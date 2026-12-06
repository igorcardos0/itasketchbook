"use client";
import Image from "next/image";
import Link from "next/link";
import { removeItem, setQty, useCart } from "@/lib/cart";
import { useProducts } from "./CatalogProvider";
import { brl, coverOf, describeSelection, isValidSelection, unitPrice } from "@/lib/pricing";

export function useCartLines() {
  const items = useCart();
  const products = useProducts();
  const lines = items.flatMap((i) => {
    const p = products.find((x) => x.slug === i.slug);
    if (!p || !isValidSelection(p, i.sel)) return [];
    return [{ item: i, product: p, unit: unitPrice(p, i.sel) }];
  });
  return { lines, total: lines.reduce((s, l) => s + l.unit * l.item.qty, 0), count: lines.reduce((s, l) => s + l.item.qty, 0) };
}

export function CartView() {
  const { lines, total } = useCartLines();

  if (!lines.length)
    return (
      <div className="empty">
        <Image src="/img/selo.svg" alt="" width={112} height={112} />
        <h2 style={{ fontSize: "2rem" }}>Seu carrinho está vazio.</h2>
        <p className="muted" style={{ margin: ".6rem 0 1.6rem" }}>Escolha um caderno e monte do seu jeito.</p>
        <Link href="/loja" className="btn">Ver o catálogo</Link>
      </div>
    );

  return (
    <div className="two">
      <div>
        {lines.map(({ item, product, unit }) => {
          const cover = coverOf(product, item.sel);
          return (
            <div className="line" key={item.id}>
              <div className="thumb">
                {cover.image ? <Image src={cover.image} alt="" width={88} height={88} unoptimized={!cover.image.startsWith("/img/")} /> : <div style={{ background: cover.color ?? "#ccc", width: "100%", height: "100%" }} />}
              </div>
              <div>
                <h3>{product.name}</h3>
                <ul>
                  {describeSelection(product, item.sel).map((d) => <li key={d.group}>{d.group}: {d.value}</li>)}
                  {item.note && <li>Recado: “{item.note}”</li>}
                </ul>
                <div className="qty">
                  <button type="button" onClick={() => setQty(item.id, item.qty - 1)} aria-label="Menos um">−</button>
                  <span>{item.qty}</span>
                  <button type="button" onClick={() => setQty(item.id, item.qty + 1)} aria-label="Mais um">+</button>
                </div>
                <br />
                <button type="button" className="rm" onClick={() => removeItem(item.id)}>Remover</button>
              </div>
              <div className="lp">{brl(unit * item.qty)}</div>
            </div>
          );
        })}
      </div>
      <aside className="sum">
        <h2>Resumo</h2>
        <div className="row"><span>Subtotal</span><span>{brl(total)}</span></div>
        <div className="row"><span>Entrega</span><span>no próximo passo</span></div>
        <div className="row tot"><span>Total</span><span>{brl(total)}</span></div>
        <p className="small">Cada caderno é feito depois do pedido. O prazo é combinado com o ateliê.</p>
        <Link href="/checkout" className="btn block" style={{ marginTop: "1.2rem" }}>Ir para entrega e Pix →</Link>
        <Link href="/loja" className="btn ghost block sm" style={{ marginTop: ".7rem" }}>Continuar comprando</Link>
      </aside>
    </div>
  );
}
