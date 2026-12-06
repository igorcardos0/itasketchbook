"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { addItem } from "@/lib/cart";
import { useProducts } from "./CatalogProvider";
import { Steps } from "./Steps";
import { brl, coverOf, defaultSelection, fromPrice, unitPrice } from "@/lib/pricing";

export function Configurator({ product: p }: { product: Product }) {
  const router = useRouter();
  const all = useProducts();
  const related = [...all.filter((x) => x.slug !== p.slug && (x.category ?? "Cadernos") === (p.category ?? "Cadernos")), ...all.filter((x) => x.slug !== p.slug && (x.category ?? "Cadernos") !== (p.category ?? "Cadernos"))].slice(0, 3);
  const [sel, setSel] = useState(() => defaultSelection(p));
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);
  const unit = unitPrice(p, sel);
  const cover = coverOf(p, sel);

  const add = () => {
    addItem({ slug: p.slug, sel, note: note.trim(), qty });
    setAdded(true);
  };

  return (
    <div className="wrap">
      <Steps at={2} />
      <p className="crumbs"><Link href="/loja">Catálogo</Link> / <Link href={`/loja?cat=${p.category ?? "Cadernos"}`}>{p.category ?? "Cadernos"}</Link> / {p.name}</p>
      <div className="pdp">
        <div className="gallery">
          <div className="main">
            <Image src={cover.image ?? p.image} alt={`${p.name}${cover.image ? ", capa escolhida" : ""}`} width={560} height={560} priority unoptimized={!(cover.image ?? p.image).startsWith("/img/")} />
            {!cover.image && cover.color && <span className="capachip"><i style={{ background: cover.color }} />Capa escolhida</span>}
          </div>
        </div>

        <div>
          <p className="tag">{p.tag}</p>
          <h1>{p.name}</h1>
          <p className="muted">{p.description}</p>

          {p.groups.map((g) => (
            <div className="group" key={g.id}>
              <div className="gl">
                <span>{g.label}</span>
                {g.help && <small>{g.help}</small>}
              </div>
              <div className="choices" role="radiogroup" aria-label={g.label}>
                {g.choices.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={sel[g.id] === c.id}
                    className="choice"
                    onClick={() => setSel((cur) => ({ ...cur, [g.id]: c.id }))}
                  >
                    {(c.image || c.color) && (
                      <span className="dot" style={c.image ? { backgroundImage: `url(${c.image})` } : { background: c.color }} />
                    )}
                    <span>
                      <span className="l">{c.label}{c.add !== 0 && <span className="a">{c.add > 0 ? "+" : "−"}{brl(Math.abs(c.add))}</span>}</span>
                      {c.hint && <span className="h">{c.hint}</span>}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="group">
            <label className="gl" htmlFor="nota"><span>Dedicatória ou recado para o ateliê <small>(opcional)</small></span></label>
            <textarea id="nota" maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ex.: é presente de Natal, pode ir embrulhado?" />
          </div>

          <div className="buy">
            <div className="price">{brl(unit * qty)}</div>
            <div className="qty" aria-label="Quantidade">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Menos um">−</button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty(Math.min(20, qty + 1))} aria-label="Mais um">+</button>
            </div>
            <button type="button" className="btn" onClick={add}>Adicionar ao carrinho</button>
          </div>

          {added && (
            <div className="added" role="status">
              <span>✓ Adicionado ao carrinho.</span>
              <span style={{ display: "flex", gap: ".6rem", flexWrap: "wrap" }}>
                <Link href="/loja" className="btn ghost sm">Continuar no catálogo</Link>
                <button type="button" className="btn sm" onClick={() => router.push("/carrinho")}>Ir para o carrinho →</button>
              </span>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="related" aria-label="Veja também">
          <h2>Veja também</h2>
          <div className="rel">
            {related.map((r) => (
              <Link key={r.slug} href={`/loja/${r.slug}`} className="rc">
                <Image src={r.image} alt="" width={200} height={200} unoptimized={!r.image.startsWith("/img/")} />
                <span className="n">{r.name}</span>
                <span className="p">A partir de {brl(fromPrice(r))}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
