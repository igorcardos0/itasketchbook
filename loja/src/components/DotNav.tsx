"use client";
import { useEffect, useState } from "react";

const ITEMS = [["inicio", "Início"], ["instagram", "Instagram"], ["sobre", "Sobre"]];

/* Navegação lateral por seções: pontos à direita que acompanham a rolagem. */
export function DotNav() {
  const [cur, setCur] = useState("inicio");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setCur(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    ITEMS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav className="dotnav" aria-label="Seções da página">
      {ITEMS.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={cur === id ? "on" : ""} aria-label={label}><span>{label}</span><i /></a>
      ))}
    </nav>
  );
}
