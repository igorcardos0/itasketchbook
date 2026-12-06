import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/ProductGrid";
import { getCatalog } from "@/lib/store";

export default async function Home() {
  const products = (await getCatalog()).products.filter((p) => p.published);
  return (
    <>
      <section className="wrap hero">
        <div>
          <p className="eyebrow">Cadernos artesanais · Salto, SP</p>
          <h1>Feito à mão, <em>ponto a ponto.</em></h1>
          <p className="lead">O papel perfeito para o seu próximo desenho. Cadernos de aquarela costurados à mão, folha por folha, para durar uma vida.</p>
          <div className="cta">
            <Link href="/loja" className="btn">Escolher meu caderno</Link>
            <Link href="/encomenda" className="btn ghost">Encomenda sob medida</Link>
          </div>
        </div>
        <div className="collage" aria-hidden="true">
          <figure className="photo p1"><Image src="/img/caderno-floral.jpg" alt="" width={200} height={267} /></figure>
          <figure className="photo p2"><Image src="/img/costura-rosa.jpg" alt="" width={200} height={267} /></figure>
          <figure className="photo p3"><Image src="/img/teste-aquarela.jpg" alt="" width={200} height={267} /></figure>
          <Image className="seal" src="/img/selo.svg" alt="" width={248} height={248} priority />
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
        <p className="eyebrow">Os cadernos</p>
        <h2>Monte o seu refúgio criativo.</h2>
        <p className="sub">Você escolhe o tamanho, o papel e a capa. O ateliê faz o seu caderno folha por folha.</p>
        <ProductGrid products={products} />
      </section>

      <section id="processo" className="block process">
        <div className="wrap">
          <p className="eyebrow">O processo</p>
          <h2>Folha por folha.</h2>
          <p className="sub">Nada aqui sai de uma máquina. Cada etapa passa pelas mãos de quem faz.</p>
          <div className="steps">
            <div className="step"><h3>O papel</h3><p>Escolhemos o papel pensando em aquarela, de 200g até 300g.</p></div>
            <div className="step"><h3>A costura</h3><p>As folhas são costuradas à mão, com linha, agulha e paciência.</p></div>
            <div className="step"><h3>A capa</h3><p>Capa dura revestida em tecido ou cor lisa, cortada e colada na bancada.</p></div>
            <div className="step"><h3>O acabamento</h3><p>Elástico, cantoneiras metálicas e fita de marcação para fechar a peça.</p></div>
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
