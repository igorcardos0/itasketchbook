import Image from "next/image";
import Link from "next/link";

/* Versão 2: o topo é a capa de um caderno azul, com costura e selo carimbado. */
export function HeroB() {
  return (
    <section className="heroB">
      <div className="cover">
        <div className="stitchbox" />
        <div className="ctext">
          <p className="eyebrow rise" style={{ animationDelay: "0.1s" }}>Cadernos artesanais · Salto, SP</p>
          <h1 aria-label="Feito à mão, ponto a ponto.">
            {["Feito", "à", "mão,"].map((w, i) => <span key={w} className="w" style={{ animationDelay: `${0.25 + i * 0.12}s` }}>{w}&nbsp;</span>)}
            <em>{["ponto", "a", "ponto."].map((w, i) => <span key={w + i} className="w" style={{ animationDelay: `${0.65 + i * 0.14}s` }}>{w}&nbsp;</span>)}</em>
          </h1>
          <p className="lead rise" style={{ animationDelay: "1.1s" }}>O papel perfeito para o seu próximo desenho. Costurado à mão, folha por folha.</p>
          <div className="cta rise" style={{ animationDelay: "1.3s" }}>
            <Link href="/loja" className="btn cream">Ver catálogo</Link>
            <Link href="/encomenda" className="btn ghost light">Encomenda sob medida</Link>
          </div>
        </div>
        <div className="bookart" aria-hidden="true">
          <figure className="sheet s1"><Image src="/img/demo-paisagem.jpg" alt="" width={420} height={420} priority /></figure>
          <figure className="sheet s2"><Image src="/img/demo-bolso.jpg" alt="" width={300} height={300} /></figure>
          <Image className="stamp" src="/img/selo-creme.svg" alt="" width={190} height={190} />
          <span className="ribbon" />
        </div>
      </div>
    </section>
  );
}
