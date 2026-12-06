"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";

export function SiteHeader() {
  const count = useCart().reduce((n, i) => n + i.qty, 0);
  const path = usePathname();
  if (path === "/v3") return <SideMenu count={count} side base="/v3" />;
  return (
    <>
    <header className="top deskonly">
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
    <SideMenu count={count} base={path === "/v2" ? "/v2" : "/"} />
    </>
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
function SideMenu({ count, side = false, base = "/" }: { count: number; side?: boolean; base?: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <div className={open ? "sidebar-top open" : "sidebar-top"}>
        <span aria-hidden="true" />
        <Link href={base} className="brand" aria-label="Itá Sketchbook" onClick={close}><Image src="/img/selo-creme.svg" alt="Itá Sketchbook" width={56} height={56} /><span className="bname">Itá Sketchbook</span></Link>
        <button className="burger" aria-expanded={open} aria-label="Abrir menu" onClick={() => setOpen((o) => !o)}><i /><i /><i /></button>
      </div>
      <aside className={`sidemenu ${side ? "side" : "mobonly"}${open ? " open" : ""}`} aria-label="Menu">
        <Link href={base} className="sbrand" onClick={close}>
          <Image src="/img/selo-creme.svg" alt="" width={150} height={150} priority />
          <span>Itá Sketchbook</span>
          <small>Feito à mão, ponto a ponto</small>
        </Link>
        <nav>
          <a href={`${base}#inicio`} onClick={close}>Início</a>
          <Link href="/loja" onClick={close}>Catálogo</Link>
          <a href={`${base}#instagram`} onClick={close}>Instagram</a>
          <a href={`${base}#sobre`} onClick={close}>Sobre o ateliê</a>
          <Link href="/encomenda" onClick={close}>Sob medida</Link>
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
