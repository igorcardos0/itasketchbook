import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export function About({ variant = "a", id }: { variant?: "a" | "b" | "c"; id?: string }) {
  return (
    <section id={id} className={`home-sec about ${variant}`}>
      <div className="wrap inner">
        <Reveal className="txt">
          <p className="eyebrow">Sobre o ateliê</p>
          <h2>Feito por duas pessoas, folha por folha.</h2>
          <p className="sub">
            A Itá Sketchbook nasceu em Salto, SP, pelas mãos de Lázaro Cardoso e Monalisa Lima. Cada caderno tem capa dura revestida, papel para aquarela e costura feita à mão, com elástico e cantoneiras para durar uma vida.
          </p>
          <ul className="facts">
            <li><b>Capa</b> dura revestida</li>
            <li><b>Papel</b> para aquarela</li>
            <li><b>Costura</b> manual</li>
          </ul>
          <div className="cta">
            <Link href="/loja" className="btn">Ver o catálogo</Link>
            <Link href="/encomenda" className="btn ghost">Encomenda sob medida</Link>
          </div>
        </Reveal>
        <Reveal className="seal" delay={150}>
          <Image src={variant === "b" ? "/img/selo-creme.svg" : "/img/selo.svg"} alt="Selo Itá Sketchbook" width={320} height={320} />
        </Reveal>
      </div>
    </section>
  );
}
