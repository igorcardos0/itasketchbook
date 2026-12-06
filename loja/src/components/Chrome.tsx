"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";

/* Menu lateral do site inteiro. No celular vira uma barra fina (carrinho · logo · menu) com gaveta. */
export function SiteHeader() {
  const count = useCart().reduce((n, i) => n + i.qty, 0);
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  /* Na própria home, rola até a seção; nas outras páginas, vai para a home já na seção. */
  const go = (id: string) => (e: React.MouseEvent) => {
    close();
    if (path === "/") {
      e.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", `/#${id}`);
    }
  };
  const on = (p: string) => (p === "/" ? path === "/" : path.startsWith(p));
  const cur = (p: string) => (on(p) ? { "aria-current": "page" as const, className: "on" } : {});
  return (
    <>
      <div className={open ? "sidebar-top open" : "sidebar-top"}>
        <Link href="/carrinho" className="mcart" aria-label={`Carrinho, ${count} itens`} onClick={close}>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>
          {count > 0 && <b>{count}</b>}
        </Link>
        <Link href="/" className="brand" aria-label="Itá Sketchbook" onClick={close}>
          <Image src="/img/selo-creme.svg" alt="Itá Sketchbook" width={56} height={56} />
          <span className="bname">Itá Sketchbook</span>
        </Link>
        <button className="burger" aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen((o) => !o)}><i /><i /><i /></button>
      </div>
      <aside className={open ? "sidemenu side open" : "sidemenu side"} aria-label="Menu">
        <Link href="/" className="sbrand" onClick={close}>
          <Image src="/img/selo-creme.svg" alt="" width={150} height={150} priority />
          <span>Itá Sketchbook</span>
          <small>Feito à mão, ponto a ponto</small>
        </Link>
        <nav>
          <Link href="/" {...cur("/")} onClick={close}>Início</Link>
          <Link href="/loja" {...cur("/loja")} onClick={close}>Catálogo</Link>
          <Link href="/encomenda" {...cur("/encomenda")} onClick={close}>Sob medida</Link>
          <Link href="/#instagram" onClick={go("instagram")}>Instagram</Link>
          <Link href="/#sobre" onClick={go("sobre")}>Sobre o ateliê</Link>
        </nav>
        <div className="sfoot">
          <Link href="/loja" className="btn cream" onClick={close}>Ver catálogo</Link>
          <Link href="/carrinho" className={on("/carrinho") || on("/checkout") ? "scart on" : "scart"} onClick={close}>Carrinho {count > 0 && <b>{count}</b>}</Link>
        </div>
      </aside>
      {open && <button className="scrim" aria-label="Fechar menu" onClick={close} />}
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
        <nav className="fnav" aria-label="Rodapé">
          <Link href="/loja">Catálogo</Link>
          <Link href="/encomenda">Sob medida</Link>
          <Link href="/carrinho">Carrinho</Link>
          <a href="https://www.instagram.com/itasketchbook/" target="_blank" rel="noreferrer">@itasketchbook</a>
        </nav>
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
