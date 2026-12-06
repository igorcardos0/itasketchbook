"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";

export function SiteHeader() {
  const count = useCart().reduce((n, i) => n + i.qty, 0);
  return (
    <header className="top">
      <div className="wrap bar">
        <Link href="/" className="brand">
          <Image src="/img/selo.svg" alt="" width={40} height={40} />
          Itá Sketchbook
        </Link>
        <nav className="main">
          <Link href="/#processo">Processo</Link>
          <Link href="/encomenda">Sob medida</Link>
        </nav>
        <Link href="/loja" className="navcat">Catálogo</Link>
        <Link href="/carrinho" className="cartlink" aria-label={`Carrinho, ${count} itens`}>
          Carrinho {count > 0 && <b>{count}</b>}
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <Image src="/img/selo.svg" alt="Itá Sketchbook" width={72} height={72} />
        <p className="serif" style={{ fontSize: "1.3rem", opacity: 1 }}>Feito à mão, ponto a ponto.</p>
        <p>Por Lázaro Cardoso &amp; Monalisa Lima · Salto, SP</p>
        <p><a href="https://www.instagram.com/itasketchbook/" target="_blank" rel="noreferrer">@itasketchbook</a></p>
        <p className="dev">
          <a href="https://bummi-site.vercel.app" target="_blank" rel="noreferrer">
            <Image src="/img/bummi.svg" alt="" width={84} height={29} unoptimized />
            <span>Desenvolvido por <b>bummibrasil</b></span>
          </a>
        </p>
      </div>
    </footer>
  );
}
