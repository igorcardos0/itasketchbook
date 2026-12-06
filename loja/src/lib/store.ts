import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { SEED_CATALOG, type Catalog } from "./catalog";

/* Onde o catálogo fica guardado.
   - Sem BLOB_READ_WRITE_TOKEN: arquivos na pasta do projeto (data/ e public/uploads/). Serve para rodar no computador.
   - Com BLOB_READ_WRITE_TOKEN (Vercel Blob): na nuvem. É o que funciona depois de publicado na Vercel,
     porque lá o disco é só de leitura. */
const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const DATA = path.join(process.cwd(), "data", "catalog.json");
const UPLOADS = path.join(process.cwd(), "public", "uploads");
const BLOB_KEY = "catalog/catalog.json";

export const storageKind = useBlob ? "blob" : "arquivo";
export const canWrite = useBlob || !process.env.VERCEL;

export async function getCatalog(): Promise<Catalog> {
  try {
    if (useBlob) {
      const { list } = await import("@vercel/blob");
      const { blobs } = await list({ prefix: BLOB_KEY, limit: 1 });
      if (!blobs[0]) return SEED_CATALOG;
      const res = await fetch(`${blobs[0].url}?t=${Date.now()}`, { cache: "no-store" });
      return normalize(await res.json());
    }
    return normalize(JSON.parse(await fs.readFile(DATA, "utf-8")));
  } catch {
    return SEED_CATALOG;
  }
}

export async function saveCatalog(c: Catalog) {
  if (!canWrite) throw new Error("Armazenamento não configurado: cadastre BLOB_READ_WRITE_TOKEN na Vercel para salvar pelo painel.");
  const json = JSON.stringify(c, null, 2);
  if (useBlob) {
    const { put } = await import("@vercel/blob");
    await put(BLOB_KEY, json, { access: "public", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json", cacheControlMaxAge: 60 });
    return;
  }
  await fs.mkdir(path.dirname(DATA), { recursive: true });
  await fs.writeFile(DATA, json, "utf-8");
}

const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

/* Guarda a foto enviada e devolve o endereço público. Aceita só JPG, PNG e WebP de até 4 MB. */
export async function saveImage(file: File): Promise<string> {
  const ext = EXT[file.type];
  if (!ext) throw new Error("A foto precisa ser JPG, PNG ou WebP.");
  if (file.size > 4 * 1024 * 1024) throw new Error("A foto passa de 4 MB. Reduza e tente de novo.");
  const bytes = Buffer.from(await file.arrayBuffer());
  const ok = (ext === "jpg" && bytes[0] === 0xff && bytes[1] === 0xd8) || (ext === "png" && bytes.subarray(1, 4).toString() === "PNG") || (ext === "webp" && bytes.subarray(8, 12).toString() === "WEBP");
  if (!ok) throw new Error("Esse arquivo não parece uma foto válida.");
  const name = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  if (!canWrite) throw new Error("Armazenamento não configurado: cadastre BLOB_READ_WRITE_TOKEN na Vercel para enviar fotos.");
  if (useBlob) {
    const { put } = await import("@vercel/blob");
    return (await put(`produtos/${name}`, bytes, { access: "public", contentType: file.type, addRandomSuffix: false })).url;
  }
  await fs.mkdir(UPLOADS, { recursive: true });
  await fs.writeFile(path.join(UPLOADS, name), bytes);
  return `/uploads/${name}`;
}

/* Garante a forma do catálogo mesmo se o arquivo foi editado à mão. */
function normalize(raw: Partial<Catalog>): Catalog {
  return {
    pricesConfirmed: Boolean(raw.pricesConfirmed),
    products: Array.isArray(raw.products) ? raw.products.map((p) => ({ ...p, published: p.published !== false })) : SEED_CATALOG.products,
  };
}
