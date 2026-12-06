/* Catálogo da Itá Sketchbook.
   ⚠ PREÇOS, TAMANHOS E CORES SÃO EXEMPLOS. Só o que está nos posts do Instagram é fato
   (capa dura revestida, papel 200g, costura manual, elástico, cantoneiras, papel Baohong 300g em teste).
   Enquanto não houver preço real, TODOS os valores ficam em R$ 999,99 (base 999.99 e nenhum adicional).
   Quando o Lázaro confirmar, ajuste os valores aqui e troque PRICES_CONFIRMED para true. */
export const PRICES_CONFIRMED = false;

export type Choice = { id: string; label: string; hint?: string; add: number; image?: string; color?: string };
export type OptionGroup = { id: string; label: string; help?: string; choices: Choice[] };
export type Product = {
  slug: string;
  name: string;
  tag: string;
  short: string;
  description: string;
  base: number;
  image: string;
  groups: OptionGroup[];
};

const COVERS: Choice[] = [
  { id: "floral-azul", label: "Floral azul e rosa", hint: "Tecido", add: 0, image: "/img/caderno-floral.jpg" },
  { id: "floral-rosa", label: "Floral rosé", hint: "Tecido", add: 0, image: "/img/costura-rosa.jpg" },
  { id: "marinho", label: "Azul-marinho liso", hint: "Capa revestida", add: 0, color: "#1d2c6a" },
  { id: "verde", label: "Verde liso", hint: "Capa revestida", add: 0, color: "#1a5a50" },
];

const SIZES: Choice[] = [
  { id: "a6", label: "A6", hint: "10,5 × 14,8 cm", add: 0 },
  { id: "a5", label: "A5", hint: "14,8 × 21 cm", add: 0 },
];

export const PRODUCTS: Product[] = [
  {
    slug: "sketchbook-aquarela",
    name: "Sketchbook para aquarela",
    tag: "Para aquarela",
    short: "Capa dura revestida, papel 200g, costura manual, elástico e cantoneiras metálicas.",
    description:
      "Feito folha por folha, com acabamento pensado para você. Capa dura revestida, papel 200g, costura manual, elástico e cantoneiras metálicas para durar uma vida. Um refúgio criativo, ou um presente feito com afeto.",
    base: 999.99,
    image: "/img/caderno-floral.jpg",
    groups: [
      { id: "tamanho", label: "Tamanho", choices: SIZES },
      {
        id: "papel",
        label: "Papel",
        help: "O papel de 300g da Baohong ainda está em teste no ateliê.",
        choices: [
          { id: "200g", label: "Aquarela 200g", hint: "Padrão", add: 0 },
          { id: "300g", label: "Baohong 300g", hint: "Mais encorpado", add: 0 },
        ],
      },
      { id: "capa", label: "Capa", choices: COVERS },
      {
        id: "acabamento",
        label: "Acabamento",
        choices: [
          { id: "completo", label: "Elástico + cantoneiras", hint: "Metálicas", add: 0 },
          { id: "elastico", label: "Só elástico", add: 0 },
        ],
      },
    ],
  },
  {
    slug: "sketchbook-sustentavel",
    name: "Sketchbook sustentável",
    tag: "Sustentável",
    short: "Costurado à mão com materiais sustentáveis, numa linha mais acessível.",
    description:
      "Sketchbook artesanal de baixo custo, costurado à mão com materiais sustentáveis. Tecido florido na capa e fita de cetim como marcador de página.",
    base: 999.99,
    image: "/img/costura-rosa.jpg",
    groups: [
      { id: "tamanho", label: "Tamanho", choices: SIZES },
      { id: "capa", label: "Tecido da capa", choices: COVERS.slice(0, 2) },
    ],
  },
];

export const findProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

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
