"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, type Product } from "@/lib/catalog";
import { brl, fromPrice } from "@/lib/pricing";

export function CatalogView({ products, initial = "Todos" }: { products: Product[]; initial?: string }) {
  const [cat, setCat] = useState(CATEGORIES.includes(initial) ? initial : "Todos");
  const cats = ["Todos", ...CATEGORIES.filter((c) => products.some((p) => (p.category ?? "Cadernos") === c))];
  const shown = products.filter((p) => cat === "Todos" || (p.category ?? "Cadernos") === cat);
  return (
    <>
      <div className="chips" role="tablist" aria-label="Categorias">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "chip on" : "chip"} onClick={() => setCat(c)}>
            {c}
            <small>{c === "Todos" ? products.length : products.filter((p) => (p.category ?? "Cadernos") === c).length}</small>
          </button>
        ))}
      </div>
      <div className="grid3" key={cat}>
        {shown.map((p, i) => (
          <Link key={p.slug} href={`/loja/${p.slug}`} className="pcard pop" style={{ animationDelay: `${i * 70}ms` }}>
            <div className="ph"><Image src={p.image} alt="" width={420} height={315} unoptimized={!p.image.startsWith("/img/")} /></div>
            <div className="body">
              <span className="tag">{p.tag}</span>
              <h3>{p.name}</h3>
              <p>{p.short}</p>
              <p className="from">A partir de {brl(fromPrice(p))} · Personalizar →</p>
            </div>
          </Link>
        ))}
        {(cat === "Todos" || cat === "Cadernos") && (
          <Link href="/encomenda" className="pcard pop" style={{ animationDelay: `${shown.length * 70}ms` }}>
            <div className="ph seal"><Image src="/img/selo.svg" alt="" width={260} height={260} /></div>
            <div className="body">
              <span className="tag">Sob medida</span>
              <h3>Encomenda especial</h3>
              <p>Uma peça única, do seu jeito: tamanho, papel, tecido e acabamento.</p>
              <p className="from">Peça um orçamento →</p>
            </div>
          </Link>
        )}
      </div>
    </>
  );
}
