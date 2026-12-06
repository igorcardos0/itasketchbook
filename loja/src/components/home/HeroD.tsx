"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/catalog";
import { brl, fromPrice } from "@/lib/pricing";
import { HeroText } from "./HeroText";

/* Versão 2: texto à esquerda e, à direita, um palco que troca de produto sozinho. */
export function HeroD({ products }: { products: Product[] }) {
  const list = products.slice(0, 6);
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || list.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % list.length), 4500);
    return () => clearInterval(t);
  }, [hold, list.length]);
  const p = list[i];
  if (!p) return null;
  return (
    <section id="inicio" className="wrap heroD">
      <HeroText />
      <div className="stage" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
        <Image className="stageseal" src="/img/selo.svg" alt="" width={420} height={420} aria-hidden="true" />
        <Link key={p.slug} href={`/loja/${p.slug}`} className="spot">
          <Image src={p.image} alt={p.name} width={420} height={420} priority unoptimized={!p.image.startsWith("/img/")} />
          <span className="tag">{p.tag}</span>
          <span className="n">{p.name}</span>
          <span className="p">A partir de {brl(fromPrice(p))} · Personalizar →</span>
        </Link>
        <div className="thumbs" role="tablist" aria-label="Produtos em destaque">
          {list.map((x, k) => (
            <button key={x.slug} role="tab" aria-selected={k === i} aria-label={x.name} className={k === i ? "on" : ""} onClick={() => setI(k)}>
              <Image src={x.image} alt="" width={64} height={64} unoptimized={!x.image.startsWith("/img/")} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
