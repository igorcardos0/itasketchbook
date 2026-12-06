import { NextResponse } from "next/server";
import { getCatalog } from "@/lib/store";
import { describeSelection, isValidSelection, unitPrice } from "@/lib/pricing";
import { pixPayload } from "@/lib/pix";

/* O preço NUNCA vem do navegador: é recalculado aqui a partir do catálogo. */
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const digits = (v: unknown) => (typeof v === "string" ? v.replace(/\D/g, "") : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ erro: "Pedido inválido." }, { status: 400 });
  }

  const nome = str(body.nome, 80);
  const whatsapp = digits(body.whatsapp);
  const email = str(body.email, 100);
  const entrega = body.entrega === "envio" ? "envio" : "retirada";
  const presente = Boolean(body.presente);
  const obs = str(body.obs, 400);
  const end = (body.endereco ?? {}) as Record<string, unknown>;
  const endereco = { cep: digits(end.cep), rua: str(end.rua, 100), numero: str(end.numero, 12), bairro: str(end.bairro, 60), cidade: str(end.cidade, 60), uf: str(end.uf, 2).toUpperCase(), complemento: str(end.complemento, 60) };

  if (nome.length < 2) return NextResponse.json({ erro: "Informe seu nome." }, { status: 400 });
  if (whatsapp.length < 10 || whatsapp.length > 13) return NextResponse.json({ erro: "Informe um WhatsApp com DDD." }, { status: 400 });
  if (entrega === "envio" && (endereco.cep.length !== 8 || !endereco.rua || !endereco.numero || !endereco.bairro || !endereco.cidade || endereco.uf.length !== 2))
    return NextResponse.json({ erro: "Preencha o endereço completo para o envio." }, { status: 400 });

  const raw = Array.isArray(body.itens) ? body.itens : [];
  if (!raw.length || raw.length > 20) return NextResponse.json({ erro: "O carrinho está vazio." }, { status: 400 });

  const products = (await getCatalog()).products.filter((p) => p.published);
  const itens = [];
  let total = 0;
  for (const r of raw as Record<string, unknown>[]) {
    const p = products.find((x) => x.slug === str(r.slug, 60));
    const sel = (r.sel ?? {}) as Record<string, string>;
    const qty = Number(r.qty);
    if (!p || !isValidSelection(p, sel) || !Number.isInteger(qty) || qty < 1 || qty > 20)
      return NextResponse.json({ erro: "Um item do carrinho não existe mais. Remova e adicione de novo." }, { status: 400 });
    const unit = unitPrice(p, sel);
    total += unit * qty;
    itens.push({ produto: p.name, qty, unit, opcoes: describeSelection(p, sel), nota: str(r.note, 200) });
  }

  const codigo = "ITA-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 4).toUpperCase();
  const pedido = { codigo, criado: new Date().toISOString(), cliente: { nome, whatsapp, email }, entrega, endereco: entrega === "envio" ? endereco : null, presente, obs, itens, total };

  const chave = process.env.PIX_KEY;
  const pix = chave
    ? pixPayload({ key: chave, name: process.env.PIX_NAME || "Ita Sketchbook", city: process.env.PIX_CITY || "Salto", amount: total, txid: codigo })
    : null;

  /* Guarda o pedido onde o Lázaro enxerga (Google Sheets via Apps Script, Make, Zapier…). Opcional. */
  const hook = process.env.ORDERS_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(pedido), signal: AbortSignal.timeout(5000) });
    } catch {}
  }

  return NextResponse.json({ pedido, pix });
}
