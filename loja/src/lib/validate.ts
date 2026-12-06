import { CATEGORIES, type Choice, type OptionGroup, type Product } from "./catalog";

export const slugify = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

const txt = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const money = (v: unknown) => {
  const n = typeof v === "number" ? v : Number(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : NaN;
};

/* Valida e limpa o que veio do formulário do painel. Devolve o produto pronto ou uma mensagem de erro em português. */
export function cleanProduct(raw: unknown, image: string): { product: Product } | { erro: string } {
  const r = (raw ?? {}) as Record<string, unknown>;
  const name = txt(r.name, 80);
  if (name.length < 2) return { erro: "Dê um nome ao produto." };
  const base = money(r.base);
  if (!(base >= 0 && base <= 100000)) return { erro: "O preço precisa ser um valor entre R$ 0 e R$ 100.000." };

  const rawGroups = Array.isArray(r.groups) ? r.groups : [];
  if (rawGroups.length > 8) return { erro: "No máximo 8 grupos de opções." };
  const groups: OptionGroup[] = [];
  const usedG = new Set<string>();
  for (const g of rawGroups as Record<string, unknown>[]) {
    const label = txt(g.label, 40);
    if (!label) return { erro: "Todo grupo de opções precisa de um nome (ex.: Tamanho)." };
    let gid = slugify(label) || "grupo";
    while (usedG.has(gid)) gid += "-2";
    usedG.add(gid);
    const rawChoices = Array.isArray(g.choices) ? g.choices : [];
    if (!rawChoices.length) return { erro: `O grupo "${label}" precisa de pelo menos uma opção.` };
    if (rawChoices.length > 20) return { erro: `O grupo "${label}" tem opções demais (máximo 20).` };
    const choices: Choice[] = [];
    const usedC = new Set<string>();
    for (const c of rawChoices as Record<string, unknown>[]) {
      const cl = txt(c.label, 60);
      if (!cl) return { erro: `Uma opção do grupo "${label}" está sem nome.` };
      const add = money(c.add ?? 0);
      if (!(add >= -100000 && add <= 100000)) return { erro: `O valor adicional de "${cl}" é inválido.` };
      let cid = slugify(cl) || "opcao";
      while (usedC.has(cid)) cid += "-2";
      usedC.add(cid);
      const choice: Choice = { id: cid, label: cl, add };
      const hint = txt(c.hint, 60);
      if (hint) choice.hint = hint;
      const color = txt(c.color, 7);
      if (color) {
        if (!/^#[0-9a-fA-F]{6}$/.test(color)) return { erro: `A cor de "${cl}" precisa ser no formato #1d2c6a.` };
        choice.color = color.toLowerCase();
      }
      const img = txt(c.image, 300);
      if (img && (img.startsWith("/img/") || img.startsWith("/uploads/") || /^https:\/\/[a-z0-9.-]+\.public\.blob\.vercel-storage\.com\//.test(img))) choice.image = img;
      choices.push(choice);
    }
    const group: OptionGroup = { id: gid, label, choices };
    const help = txt(g.help, 120);
    if (help) group.help = help;
    groups.push(group);
  }

  return {
    product: {
      slug: "",
      name,
      tag: txt(r.tag, 30) || "Caderno",
      category: CATEGORIES.includes(txt(r.category, 20)) ? txt(r.category, 20) : "Cadernos",
      short: txt(r.short, 160),
      description: txt(r.description, 800),
      base,
      image,
      published: Boolean(r.published),
      groups,
    },
  };
}
