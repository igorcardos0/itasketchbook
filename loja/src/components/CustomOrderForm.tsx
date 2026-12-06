"use client";
import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/catalog";

export function CustomOrderForm() {
  const [sent, setSent] = useState<string | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const text = [
      "Olá! Quero pedir um orçamento de caderno sob medida pelo site da Itá Sketchbook.",
      `Nome: ${v("nome")}`,
      `Tipo: ${v("tipo")}`,
      `Tamanho: ${v("tamanho") || "a combinar"}`,
      `Papel: ${v("papel")}`,
      `Capa / tecido: ${v("capa") || "a combinar"}`,
      `Quantidade: ${v("qtd")}`,
      `Prazo desejado: ${v("prazo") || "sem pressa"}`,
      `Detalhes: ${v("detalhes") || "-"}`,
    ].join("\n");
    const link = waLink(text);
    setSent(link);
    window.open(link, "_blank", "noopener");
  }

  return (
    <form className="form" onSubmit={submit}>
      <fieldset>
        <legend>Seu caderno</legend>
        <label>Seu nome<input name="nome" required autoComplete="name" /></label>
        <div className="f2">
          <label>O que você quer?
            <select name="tipo" defaultValue="Caderno para uso próprio">
              <option>Caderno para uso próprio</option>
              <option>Presente</option>
              <option>Vários cadernos (lembrança, evento)</option>
              <option>Outro</option>
            </select>
          </label>
          <label>Quantidade<input name="qtd" type="number" min={1} max={200} defaultValue={1} required /></label>
        </div>
        <div className="f2">
          <label>Tamanho <small>(A6, A5, outro)</small><input name="tamanho" /></label>
          <label>Papel
            <select name="papel" defaultValue="Aquarela 200g">
              <option>Aquarela 200g</option>
              <option>Aquarela 300g (Baohong)</option>
              <option>Ainda não sei</option>
            </select>
          </label>
        </div>
        <label>Capa ou tecido <small>(cor, estampa, referência)</small><input name="capa" /></label>
        <label>Prazo desejado <small>(opcional)</small><input name="prazo" placeholder="Ex.: antes do Natal" /></label>
        <label>Conte mais<textarea name="detalhes" placeholder="Elástico, cantoneiras, número de folhas, para quem é…" /></label>
      </fieldset>
      <button className="btn" type="submit">Enviar pedido de orçamento</button>
      <p className="muted" style={{ fontSize: ".92rem" }}>O pedido abre uma conversa no WhatsApp do ateliê, já preenchida. Nada é cobrado agora: o ateliê responde com valor e prazo.</p>
      {sent && <p className="added">Se a conversa não abriu, <a href={sent} target="_blank" rel="noreferrer">toque aqui</a>.</p>}
      <p className="muted" style={{ fontSize: ".95rem" }}>Prefere algo pronto? <Link href="/loja"><b>Ver o catálogo →</b></Link></p>
    </form>
  );
}
