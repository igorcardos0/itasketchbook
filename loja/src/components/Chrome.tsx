"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";

export function SiteHeader() {
  const count = useCart().reduce((n, i) => n + i.qty, 0);
  const path = usePathname();
  if (path === "/v3") return <SideMenu count={count} />;
  return (
    <header className="top">
      <div className="wrap bar">
        <Link href="/" className="brand">
          <Image src="/img/selo.svg" alt="" width={64} height={64} />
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

/* Menu lateral (versão 3 da página inicial). No celular vira uma barra fina com gaveta. */
function SideMenu({ count }: { count: number }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <div className="sidebar-top">
        <Link href="/" className="brand" onClick={close}><Image src="/img/selo-creme.svg" alt="" width={44} height={44} />Itá Sketchbook</Link>
        <button className="burger" aria-expanded={open} aria-label="Abrir menu" onClick={() => setOpen((o) => !o)}><i /><i /><i /></button>
      </div>
      <aside className={open ? "sidemenu open" : "sidemenu"} aria-label="Menu">
        <Link href="/" className="sbrand" onClick={close}>
          <Image src="/img/selo-creme.svg" alt="" width={150} height={150} priority />
          <span>Itá Sketchbook</span>
          <small>Feito à mão, ponto a ponto</small>
        </Link>
        <nav>
          <Link href="/#inicio" onClick={close}><b>01</b>Início</Link>
          <Link href="/loja" onClick={close}><b>02</b>Catálogo</Link>
          <Link href="/#instagram" onClick={close}><b>03</b>Instagram</Link>
          <Link href="/#sobre" onClick={close}><b>04</b>Sobre o ateliê</Link>
          <Link href="/encomenda" onClick={close}><b>05</b>Sob medida</Link>
        </nav>
        <div className="sfoot">
          <Link href="/loja" className="btn cream" onClick={close}>Ver catálogo</Link>
          <Link href="/carrinho" className="scart" onClick={close}>Carrinho {count > 0 && <b>{count}</b>}</Link>
        </div>
      </aside>
      {open && <button className="scrim" aria-label="Fechar menu" onClick={close} />}
    </>
  );
}
