import { findProduct, type Product } from "./catalog";

export type Selection = Record<string, string>;

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const defaultSelection = (p: Product): Selection =>
  Object.fromEntries(p.groups.map((g) => [g.id, g.choices[0].id]));

/* Só aceita escolhas que existem no catálogo, uma por grupo. */
export function isValidSelection(p: Product, sel: Selection) {
  return p.groups.every((g) => g.choices.some((c) => c.id === sel[g.id]));
}

export function unitPrice(p: Product, sel: Selection) {
  return p.groups.reduce((sum, g) => sum + (g.choices.find((c) => c.id === sel[g.id])?.add ?? 0), p.base);
}

export function describeSelection(p: Product, sel: Selection) {
  return p.groups.map((g) => ({ group: g.label, value: g.choices.find((c) => c.id === sel[g.id])?.label ?? "" }));
}

export const priceOfSlug = (slug: string, sel: Selection) => {
  const p = findProduct(slug);
  return p && isValidSelection(p, sel) ? unitPrice(p, sel) : null;
};

/* Menor preço possível do produto ("a partir de"). */
export const fromPrice = (p: Product) =>
  p.groups.reduce((s, g) => s + Math.min(...g.choices.map((c) => c.add)), p.base);

/* Imagem da capa escolhida (ou a foto padrão do produto). */
export function coverOf(p: Product, sel: Selection) {
  const c = p.groups.find((g) => g.id === "capa")?.choices.find((x) => x.id === sel.capa);
  return { image: c?.image ?? (c?.color ? null : p.image), color: c?.color ?? null };
}
