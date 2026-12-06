"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkCredentials, endSession, isAdmin, startSession } from "@/lib/auth";
import { getCatalog, saveCatalog, saveImage } from "@/lib/store";
import { cleanProduct, slugify } from "@/lib/validate";

export type Result = { erro?: string; ok?: string } | null;

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
const done = () => {
  revalidatePath("/", "layout");
};

/* ---- login com limite de tentativas (por IP, na memória do servidor) ---- */
const tries = new Map<string, { n: number; first: number }>();
export async function login(_: Result, f: FormData): Promise<Result> {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  const now = Date.now();
  const t = tries.get(ip);
  if (t && now - t.first < 15 * 60_000 && t.n >= 5) return { erro: "Muitas tentativas. Espere 15 minutos e tente de novo." };
  const ok = await checkCredentials(String(f.get("email") ?? ""), String(f.get("senha") ?? ""));
  if (!ok) {
    tries.set(ip, !t || now - t.first >= 15 * 60_000 ? { n: 1, first: now } : { n: t.n + 1, first: t.first });
    await new Promise((r) => setTimeout(r, 800));
    return { erro: "E-mail ou senha incorretos." };
  }
  tries.delete(ip);
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/* ---- ações do painel ---- */
export async function savePrice(slug: string, price: string): Promise<Result> {
  await requireAdmin();
  const n = Math.round(Number(price.replace(",", ".")) * 100) / 100;
  if (!(n >= 0 && n <= 100000)) return { erro: "Preço inválido." };
  try {
    const c = await getCatalog();
    const p = c.products.find((x) => x.slug === slug);
    if (!p) return { erro: "Produto não encontrado." };
    p.base = n;
    await saveCatalog(c);
    done();
    return { ok: "Salvo" };
  } catch (e) {
    return { erro: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

export async function togglePublished(slug: string): Promise<Result> {
  await requireAdmin();
  try {
    const c = await getCatalog();
    const p = c.products.find((x) => x.slug === slug);
    if (!p) return { erro: "Produto não encontrado." };
    p.published = !p.published;
    await saveCatalog(c);
    done();
    return { ok: p.published ? "Publicado" : "Tirado do ar" };
  } catch (e) {
    return { erro: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

export async function deleteProduct(slug: string): Promise<Result> {
  await requireAdmin();
  try {
    const c = await getCatalog();
    c.products = c.products.filter((x) => x.slug !== slug);
    await saveCatalog(c);
    done();
    return { ok: "Excluído" };
  } catch (e) {
    return { erro: e instanceof Error ? e.message : "Não foi possível excluir." };
  }
}

export async function setPricesConfirmed(value: boolean): Promise<Result> {
  await requireAdmin();
  try {
    const c = await getCatalog();
    c.pricesConfirmed = value;
    await saveCatalog(c);
    done();
    return { ok: "Salvo" };
  } catch (e) {
    return { erro: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

/* Cria ou edita um produto. `slug` vazio = produto novo. */
export async function saveProduct(_: Result, f: FormData): Promise<Result> {
  await requireAdmin();
  let raw: unknown;
  try {
    raw = JSON.parse(String(f.get("product") ?? ""));
  } catch {
    return { erro: "Dados do produto inválidos." };
  }
  const slug = String(f.get("slug") ?? "");
  try {
    const c = await getCatalog();
    const existing = slug ? c.products.find((x) => x.slug === slug) : undefined;
    if (slug && !existing) return { erro: "Produto não encontrado." };

    const file = f.get("image");
    let image = existing?.image ?? "";
    if (file instanceof File && file.size > 0) image = await saveImage(file);
    if (!image) return { erro: "Envie uma foto do caderno." };

    const r = cleanProduct(raw, image);
    if ("erro" in r) return { erro: r.erro };
    const product = r.product;

    if (existing) {
      product.slug = existing.slug;
      c.products = c.products.map((x) => (x.slug === existing.slug ? product : x));
    } else {
      let s = slugify(product.name) || "produto";
      const base = s;
      for (let i = 2; c.products.some((x) => x.slug === s); i++) s = `${base}-${i}`;
      product.slug = s;
      c.products.push(product);
    }
    await saveCatalog(c);
    done();
  } catch (e) {
    return { erro: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
  redirect("/admin?salvo=1");
}
