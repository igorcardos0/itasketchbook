"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { waLink } from "@/lib/catalog";
import { brl } from "@/lib/pricing";
import { Steps } from "./Steps";
import { LAST_ORDER_KEY } from "./CheckoutForm";

type Order = {
  pedido: {
    codigo: string; total: number; entrega: "retirada" | "envio";
    cliente: { nome: string };
    itens: { produto: string; qty: number; unit: number; opcoes: { group: string; value: string }[]; nota: string }[];
  };
  pix: string | null;
};

const subscribe = () => () => {};
const read = () => localStorage.getItem(LAST_ORDER_KEY);

export function OrderView() {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  const order = useMemo<Order | null>(() => {
    try { return raw ? JSON.parse(raw) : null; } catch { return null; }
  }, [raw]);
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);
  const pix = order?.pix ?? null;

  useEffect(() => {
    if (!pix) return;
    let alive = true;
    import("qrcode").then((Q) => Q.toDataURL(pix, { margin: 1, width: 360, color: { dark: "#001336", light: "#ffffff" } })).then((u) => alive && setQr(u));
    return () => { alive = false; };
  }, [pix]);

  if (!order)
    return (
      <div className="empty">
        <h2 style={{ fontSize: "2rem" }}>Não encontramos um pedido recente.</h2>
        <p className="muted" style={{ margin: ".6rem 0 1.6rem" }}>Se você acabou de pedir, chame o ateliê pelo WhatsApp.</p>
        <Link href="/loja" className="btn">Ver o catálogo</Link>
      </div>
    );

  const { pedido } = order;
  const resumo = pedido.itens.map((i) => `${i.qty}x ${i.produto} (${i.opcoes.map((o) => o.value).join(", ")})`).join("; ");
  const msg = `Olá! Acabei de fazer o pedido ${pedido.codigo} no site: ${resumo}. Total ${brl(pedido.total)}. ${pix ? "Vou pagar pelo Pix." : "Pode me passar a chave Pix?"}`;

  return (
    <div className="narrow page">
      <Steps at={5} />
      <div className="ok">
        <p className="eyebrow">Pedido recebido</p>
        <h1 style={{ marginTop: ".6rem" }}>Obrigado, {pedido.cliente.nome.split(" ")[0]}!</h1>
        <div className="code">{pedido.codigo}</div>
      </div>

      <div className="paybox">
        <h2 style={{ fontSize: "1.7rem", margin: 0 }}>Pague {brl(pedido.total)} com Pix</h2>
        {pix ? (
          <>
            {qr && <Image className="qr" src={qr} alt="QR Code do Pix" width={240} height={240} unoptimized />}
            <textarea readOnly value={pix} aria-label="Pix copia e cola" onFocus={(e) => e.currentTarget.select()} />
            <button type="button" className="btn" style={{ marginTop: ".8rem" }} onClick={() => navigator.clipboard.writeText(pix).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500); })}>
              {copied ? "✓ Copiado!" : "Copiar código Pix"}
            </button>
          </>
        ) : (
          <p className="muted" style={{ margin: "1rem 0" }}>O ateliê vai te enviar a chave Pix pelo WhatsApp. Toque no botão abaixo para avisar que fez o pedido.</p>
        )}
      </div>

      <ol className="steps2">
        <li>{pix ? "Pague pelo Pix e " : ""}envie o comprovante pelo WhatsApp.</li>
        <li>O ateliê confirma o pagamento e começa a produzir o seu caderno.</li>
        <li>{pedido.entrega === "retirada" ? "Você combina a retirada em Salto." : "O frete é combinado pelo WhatsApp antes do envio."}</li>
      </ol>

      <div className="cta" style={{ justifyContent: "center", marginTop: "2rem" }}>
        <a className="btn green" href={waLink(msg)} target="_blank" rel="noreferrer">Avisar no WhatsApp</a>
        <Link className="btn ghost" href="/loja">Voltar ao catálogo</Link>
      </div>
    </div>
  );
}
