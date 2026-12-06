import Image from "next/image";
import { getPosts } from "@/lib/instagram";
import { STORE } from "@/lib/catalog";
import { Reveal } from "@/components/Reveal";

export async function Insta({ variant = "a", id }: { variant?: "a" | "b" | "c"; id?: string }) {
  const { posts, live } = await getPosts();
  const url = `https://www.instagram.com/${STORE.instagram}/`;
  return (
    <section id={id} className={`home-sec insta ${variant}`}>
      <div className="wrap inner">
        <Reveal className="head">
          <p className="eyebrow">No Instagram</p>
          <h2>Acompanhe o ateliê.</h2>
          <p className="sub">Bancada, linha, agulha e cadernos saindo da costura. Tudo o que a gente faz, a gente mostra por lá.</p>
          <a className="btn" href={url} target="_blank" rel="noreferrer">Seguir @{STORE.instagram}</a>
        </Reveal>
        <div className="posts">
          {posts.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <a className="post" href={p.href} target="_blank" rel="noreferrer" style={{ ["--r" as string]: `${[-3, 2, -1.5, 3, -2, 1.5][i % 6]}deg` }}>
                <Image src={p.img} alt={p.alt} width={360} height={480} unoptimized={live} />
                <span>Ver no Instagram</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
