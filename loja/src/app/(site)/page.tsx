import Image from "next/image";
import Link from "next/link";
import { HeroArt } from "@/components/HeroArt";
import { Reveal } from "@/components/Reveal";
import { ProductGrid } from "@/components/ProductGrid";
import { getCatalog } from "@/lib/store";

export default async function Home() {
  const products = (await getCatalog()).products.filter((p) => p.published);
  return (
    <>
      <section className="wrap hero">
        <div>
          <p className="eyebrow rise" style={{ animationDelay: "0.1s" }}>Cadernos artesanais · Salto, SP</p>
          <h1 aria-label="Feito à mão, ponto a ponto.">
            {["Feito", "à", "mão,"].map((w, i) => <span key={w} className="w" style={{ animationDelay: `${0.25 + i * 0.12}s` }}>{w}&nbsp;</span>)}
            <em>
              {["ponto", "a", "ponto."].map((w, i) => <span key={w + i} className="w" style={{ animationDelay: `${0.65 + i * 0.14}s` }}>{w}&nbsp;</span>)}
            </em>
          </h1>
          <svg className="thread" viewBox="0 0 420 24" aria-hidden="true"><path d="M2 14 C 40 2, 70 24, 110 12 S 180 2, 220 14 S 300 24, 340 10 S 400 6, 418 12" /></svg>
          <p className="lead rise" style={{ animationDelay: "1.1s" }}>O papel perfeito para o seu próximo desenho. Cadernos de aquarela costurados à mão, folha por folha, para durar uma vida.</p>
          <div className="cta rise" style={{ animationDelay: "1.3s" }}>
            <Link href="/loja" className="btn">Ver o catálogo</Link>
            <Link href="/encomenda" className="btn ghost">Encomenda sob medida</Link>
          </div>
        </div>
        <HeroArt />
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[0, 1].map((k) => (
            <span key={k}>feito à mão ✦ ponto a ponto ✦ folha por folha ✦ papel para aquarela ✦ costura manual ✦ para durar uma vida ✦ </span>
          ))}
        </div>
      </div>

      <section className="block wrap">
        <Reveal>
          <p className="eyebrow">Explore por categoria</p>
          <h2>O que sai do ateliê.</h2>
        </Reveal>
        <div className="cats">
          {[
            { c: "Cadernos", t: "Sketchbooks e cadernos de bolso", img: "/img/caderno-floral.jpg" },
            { c: "Presentes", t: "Kits prontos para presentear", img: "/img/demo-kit.jpg" },
            { c: "Acessórios", t: "Estojos e companhias de bancada", img: "/img/demo-estojo.jpg" },
          ].map((x, i) => (
            <Reveal key={x.c} delay={i * 110}>
              <Link href={`/loja?cat=${x.c}`} className="cat">
                <Image src={x.img} alt="" width={420} height={420} />
                <span className="lab"><b>{x.c}</b>{x.t}<i>→</i></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="strip">
        <div className="wrap">
          <ul>
            <li><small>Capa</small>dura revestida</li>
            <li><small>Papel</small>para aquarela</li>
            <li><small>Costura</small>feita à mão</li>
            <li><small>Acabamento</small>elástico e cantoneiras</li>
          </ul>
        </div>
      </div>

      <section className="block wrap">
        <Reveal>
          <p className="eyebrow">Os cadernos</p>
          <h2>Monte o seu refúgio criativo.</h2>
          <p className="sub">Você escolhe o tamanho, o papel e a capa. O ateliê faz o seu caderno folha por folha.</p>
        </Reveal>
        <ProductGrid products={products} />
      </section>

<section id="processo" className="block process">
        <div className="wrap">
          <p className="eyebrow">O processo</p>
          <h2>Folha por folha.</h2>
          <p className="sub">Nada aqui sai de uma máquina. Cada etapa passa pelas mãos de quem faz.</p>
          <div className="steps">
            <Reveal className="step"><h3>O papel</h3><p>Escolhemos o papel pensando em aquarela, de 200g até 300g.</p></Reveal>
            <Reveal className="step"><h3>A costura</h3><p>As folhas são costuradas à mão, com linha, agulha e paciência.</p></Reveal>
            <Reveal className="step"><h3>A capa</h3><p>Capa dura revestida em tecido ou cor lisa, cortada e colada na bancada.</p></Reveal>
            <Reveal className="step"><h3>O acabamento</h3><p>Elástico, cantoneiras metálicas e fita de marcação para fechar a peça.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="block wrap">
        <div className="quote">
          <blockquote>“O trabalho manual une a destreza das mãos à sensibilidade humana, transformando matéria-prima em peças únicas que carregam tempo e identidade.”</blockquote>
          <cite>Itá Sketchbook</cite>
        </div>
      </section>

      <section className="block order">
        <div className="wrap">
          <p className="eyebrow">Encomenda sob medida</p>
          <h2>Uma peça única, feita para você.</h2>
          <p className="t">Conte o tamanho, o papel e o tecido da capa que você imagina. O ateliê responde com as opções e o prazo.</p>
          <div className="cta">
            <Link href="/encomenda" className="btn">Pedir um orçamento</Link>
            <Link href="/loja" className="btn ghost">Ver os cadernos prontos</Link>
          </div>
        </div>
      </section>
    </>
  );
}
