import Image from "next/image";
import Link from "next/link";

export default function RootNotFound() {
  return (
    <main className="narrow page empty" style={{ minHeight: "100svh", display: "grid", alignContent: "center" }}>
      <Image src="/img/selo.svg" alt="" width={112} height={112} style={{ margin: "0 auto" }} />
      <h1 style={{ marginTop: "1rem" }}>Esta página não está na prateleira.</h1>
      <p className="muted" style={{ margin: ".6rem 0 1.6rem" }}>O endereço pode ter mudado, ou o produto saiu do ar.</p>
      <div className="cta" style={{ justifyContent: "center" }}>
        <Link href="/loja" className="btn">Ver o catálogo</Link>
        <Link href="/" className="btn ghost">Voltar ao início</Link>
      </div>
    </main>
  );
}
