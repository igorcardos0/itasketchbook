/* Tipos e catálogo inicial da Itá Sketchbook.
   O catálogo de verdade fica guardado pelo painel (/admin): ver src/lib/store.ts.
   O SEED abaixo só é usado na primeira vez, para a loja já nascer com produtos.
   ⚠ Preços, tamanhos e cores do SEED são exemplos: o ateliê define os reais no painel. */

import seed from "./seed.json";

export const CATEGORIES = ["Cadernos", "Presentes", "Acessórios"];

export type Choice = { id: string; label: string; hint?: string; add: number; image?: string; color?: string };
export type OptionGroup = { id: string; label: string; help?: string; choices: Choice[] };
export type Product = {
  slug: string;
  name: string;
  tag: string;
  category?: string;
  short: string;
  description: string;
  base: number;
  image: string;
  published: boolean;
  groups: OptionGroup[];
};
export type Catalog = { pricesConfirmed: boolean; products: Product[] };

export const SEED_CATALOG = seed as Catalog;

export const STORE = {
  name: "Itá Sketchbook",
  city: "Salto, SP",
  instagram: "itasketchbook",
  /* WhatsApp do Lázaro, só dígitos com DDI. Ex.: 5511999999999. Defina NEXT_PUBLIC_WHATSAPP no .env.local / Vercel. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
};

export const waLink = (text: string) =>
  STORE.whatsapp
    ? `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`
    : `https://ig.me/m/${STORE.instagram}`;
