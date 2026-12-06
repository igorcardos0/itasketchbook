import "server-only";
import { STORE } from "./catalog";

export type Post = { id: string; img: string; href: string; alt: string };
const PROFILE = `https://www.instagram.com/${STORE.instagram}/`;

/* Fotos reais já publicadas no perfil (recortes). Usadas enquanto não há token do Instagram. */
const FALLBACK: Post[] = [
  { id: "1", img: "/img/ig-1.jpg", href: PROFILE, alt: "Caderno com capa de tecido floral" },
  { id: "2", img: "/img/ig-2.jpg", href: PROFILE, alt: "Costura manual de um sketchbook" },
  { id: "3", img: "/img/ig-3.jpg", href: PROFILE, alt: "Teste de papel para aquarela" },
];

/* Com INSTAGRAM_TOKEN (token de longa duração da API do Instagram), puxa os últimos posts de verdade.
   Sem ele, ou se a API falhar, mostra as fotos acima. Atualiza no máximo a cada hora. */
export async function getPosts(): Promise<{ posts: Post[]; live: boolean }> {
  const token = process.env.INSTAGRAM_TOKEN;
  if (!token) return { posts: FALLBACK, live: false };
  try {
    const r = await fetch(
      `https://graph.instagram.com/me/media?fields=id,media_type,media_url,thumbnail_url,permalink,caption&limit=8&access_token=${encodeURIComponent(token)}`,
      { next: { revalidate: 3600 } },
    );
    if (!r.ok) return { posts: FALLBACK, live: false };
    const j = (await r.json()) as { data?: { id: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string; caption?: string }[] };
    const posts = (j.data ?? [])
      .map((m) => ({ id: m.id, img: (m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url) ?? "", href: m.permalink, alt: (m.caption ?? "Post do Instagram").slice(0, 100) }))
      .filter((p) => p.img)
      .slice(0, 6);
    return posts.length ? { posts, live: true } : { posts: FALLBACK, live: false };
  } catch {
    return { posts: FALLBACK, live: false };
  }
}
