"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { deleteProduct, savePrice, setPricesConfirmed, togglePublished, type Result } from "@/app/(admin)/admin/actions";

export function RowControls({ slug, base, published, name }: { slug: string; base: number; published: boolean; name: string }) {
  const [price, setPrice] = useState(base.toFixed(2).replace(".", ","));
  const [msg, setMsg] = useState<Result>(null);
  const [pending, start] = useTransition();
  const run = (fn: () => Promise<Result>) => start(async () => setMsg(await fn()));

  return (
    <div className="ctl">
      <form onSubmit={(e) => { e.preventDefault(); run(() => savePrice(slug, price)); }} className="pr">
        <span>R$</span>
        <input value={price} onChange={(e) => setPrice(e.target.value)} inputMode="decimal" aria-label={`Preço de ${name}`} />
        <button className="btn sm ghost" disabled={pending}>Salvar preço</button>
      </form>
      <div className="acts">
        <button className="btn sm" disabled={pending} onClick={() => run(() => togglePublished(slug))}>{published ? "Tirar do ar" : "Publicar"}</button>
        <Link className="btn sm ghost" href={`/admin/produtos/${slug}`}>Editar</Link>
        <button className="btn sm ghost danger" disabled={pending} onClick={() => { if (confirm(`Excluir "${name}"? Isso não pode ser desfeito.`)) run(() => deleteProduct(slug)); }}>Excluir</button>
      </div>
      {msg?.erro && <span className="msg bad" role="alert">{msg.erro}</span>}
      {msg?.ok && <span className="msg">{msg.ok}</span>}
    </div>
  );
}

export function PricesToggle({ value }: { value: boolean }) {
  const [v, setV] = useState(value);
  const [msg, setMsg] = useState<Result>(null);
  const [pending, start] = useTransition();
  return (
    <label className="check">
      <input
        type="checkbox"
        checked={v}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.checked;
          setV(next);
          start(async () => {
            const r = await setPricesConfirmed(next);
            if (r?.erro) setV(!next);
            setMsg(r);
          });
        }}
      />
      Os preços já são os reais (tirar a faixa de demonstração da loja)
      {msg?.erro && <span className="msg bad"> {msg.erro}</span>}
    </label>
  );
}
