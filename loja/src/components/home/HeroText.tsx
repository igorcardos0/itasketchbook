import Link from "next/link";

export function HeroText({ center = false }: { center?: boolean }) {
  return (
    <div className={center ? "htext center" : "htext"}>
      <p className="eyebrow rise" style={{ animationDelay: "0.1s" }}>Cadernos artesanais · Salto, SP</p>
      <h1 aria-label="Feito à mão, ponto a ponto.">
        {["Feito", "à", "mão,"].map((w, i) => <span key={w}><span className="w" style={{ animationDelay: `${0.25 + i * 0.12}s` }}>{w}</span>{" "}</span>)}
        <em>{["ponto", "a", "ponto."].map((w, i) => <span key={w + i}><span className="w" style={{ animationDelay: `${0.65 + i * 0.14}s` }}>{w}</span>{i < 2 ? " " : ""}</span>)}</em>
      </h1>
      <svg className="thread" viewBox="0 0 420 24" aria-hidden="true"><path d="M2 14 C 40 2, 70 24, 110 12 S 180 2, 220 14 S 300 24, 340 10 S 400 6, 418 12" /></svg>
      <p className="lead rise" style={{ animationDelay: "1.1s" }}>O papel perfeito para o seu próximo desenho. Cadernos de aquarela costurados à mão, folha por folha, para durar uma vida.</p>
      <div className="cta rise" style={{ animationDelay: "1.3s" }}>
        <Link href="/loja" className="btn">Ver catálogo</Link>
        <Link href="/encomenda" className="btn ghost">Encomenda sob medida</Link>
      </div>
    </div>
  );
}
