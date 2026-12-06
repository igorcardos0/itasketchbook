"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { clearCart } from "@/lib/cart";
import { brl } from "@/lib/pricing";
import { useCartLines } from "./CartView";

export const LAST_ORDER_KEY = "ita-last-order";

export function CheckoutForm() {
  const router = useRouter();
  const { lines, total } = useCartLines();
  const [entrega, setEntrega] = useState<"retirada" | "envio">("retirada");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  if (!lines.length && !enviando)
    return (
      <div className="empty">
        <h2 style={{ fontSize: "2rem" }}>Nada para finalizar ainda.</h2>
        <p className="muted" style={{ margin: ".6rem 0 1.6rem" }}>Seu carrinho está vazio.</p>
        <Link href="/loja" className="btn">Ver o catálogo</Link>
      </div>
    );

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "");
    try {
      const res = await fetch("/api/pedido", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          nome: v("nome"), whatsapp: v("whatsapp"), email: v("email"), entrega, presente: f.get("presente") === "on", obs: v("obs"),
          endereco: { cep: v("cep"), rua: v("rua"), numero: v("numero"), complemento: v("complemento"), bairro: v("bairro"), cidade: v("cidade"), uf: v("uf") },
          itens: lines.map((l) => ({ slug: l.item.slug, sel: l.item.sel, qty: l.item.qty, note: l.item.note })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.erro || "Não foi possível enviar o pedido.");
      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(data));
      clearCart();
      router.push("/pedido");
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Algo deu errado. Tente de novo.");
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={submit} className="two">
      <div className="form">
        <fieldset>
          <legend>Seus dados</legend>
          <label>Nome completo<input name="nome" required autoComplete="name" /></label>
          <div className="f2">
            <label>WhatsApp com DDD<input name="whatsapp" required inputMode="tel" autoComplete="tel" placeholder="(11) 99999-9999" /></label>
            <label>E-mail <small>(opcional)</small><input name="email" type="email" autoComplete="email" /></label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Entrega</legend>
          <label className="radio">
            <input type="radio" name="entrega" checked={entrega === "retirada"} onChange={() => setEntrega("retirada")} />
            <span><b>Retirar em Salto</b><small>Sem custo. O ateliê combina o local e o horário pelo WhatsApp.</small></span>
          </label>
          <label className="radio">
            <input type="radio" name="entrega" checked={entrega === "envio"} onChange={() => setEntrega("envio")} />
            <span><b>Receber em casa</b><small>O frete é calculado pelo ateliê e combinado pelo WhatsApp antes do pagamento do envio.</small></span>
          </label>
          {entrega === "envio" && (
            <>
              <div className="f2">
                <label>CEP<input name="cep" required inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" /></label>
                <label>Cidade<input name="cidade" required autoComplete="address-level2" /></label>
              </div>
              <div className="f3">
                <label>Rua<input name="rua" required autoComplete="address-line1" /></label>
                <label>Número<input name="numero" required /></label>
              </div>
              <div className="f3">
                <label>Bairro<input name="bairro" required /></label>
                <label>UF<input name="uf" required maxLength={2} autoComplete="address-level1" style={{ textTransform: "uppercase" }} /></label>
              </div>
              <label>Complemento <small>(opcional)</small><input name="complemento" /></label>
            </>
          )}
        </fieldset>

        <fieldset>
          <legend>Pagamento</legend>
          <label className="radio">
            <input type="radio" checked readOnly />
            <span><b>Pix</b><small>Você paga na próxima tela, com QR Code ou “copia e cola”. O ateliê começa a produzir quando confirmar o pagamento.</small></span>
          </label>
          <label className="check"><input type="checkbox" name="presente" /> É um presente</label>
          <label>Observações <small>(opcional)</small><textarea name="obs" maxLength={400} placeholder="Algo que o ateliê precise saber?" /></label>
        </fieldset>
      </div>

      <aside className="sum">
        <h2>Seu pedido</h2>
        {lines.map(({ item, product, unit }) => (
          <div className="row" key={item.id}><span>{item.qty}× {product.name}</span><span>{brl(unit * item.qty)}</span></div>
        ))}
        <div className="row"><span>Entrega</span><span>{entrega === "retirada" ? "Grátis" : "a combinar"}</span></div>
        <div className="row tot"><span>Total</span><span>{brl(total)}</span></div>
        {erro && <p className="err" role="alert" style={{ marginTop: "1rem" }}>{erro}</p>}
        <button type="submit" className="btn block" style={{ marginTop: "1.2rem" }} disabled={enviando}>{enviando ? "Enviando…" : "Confirmar e pagar com Pix"}</button>
        <p className="small">Ao confirmar, o ateliê recebe o seu pedido. O valor final é recalculado com segurança no servidor.</p>
      </aside>
    </form>
  );
}
