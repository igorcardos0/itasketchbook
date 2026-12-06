"use client";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import { saveProduct, type Result } from "@/app/(admin)/admin/actions";
import { CATEGORIES, type Choice, type OptionGroup, type Product } from "@/lib/catalog";

type DraftChoice = Omit<Choice, "add"> & { add: string };
type DraftGroup = Omit<OptionGroup, "choices"> & { choices: DraftChoice[] };

const toDraft = (gs: OptionGroup[]): DraftGroup[] =>
  gs.map((g) => ({ ...g, choices: g.choices.map((c) => ({ ...c, add: String(c.add).replace(".", ",") })) }));

export function ProductEditor({ product }: { product?: Product }) {
  const [state, action, pending] = useActionState<Result, FormData>(saveProduct, null);
  const [name, setName] = useState(product?.name ?? "");
  const [tag, setTag] = useState(product?.tag ?? "");
  const [category, setCategory] = useState(product?.category ?? "Cadernos");
  const [short, setShort] = useState(product?.short ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [base, setBase] = useState(product ? String(product.base).replace(".", ",") : "");
  const [published, setPublished] = useState(product?.published ?? false);
  const [groups, setGroups] = useState<DraftGroup[]>(() => toDraft(product?.groups ?? []));
  const [preview, setPreview] = useState<string | null>(null);
  const [fileErr, setFileErr] = useState("");

  const setGroup = (i: number, patch: Partial<DraftGroup>) => setGroups((gs) => gs.map((g, k) => (k === i ? { ...g, ...patch } : g)));
  const setChoice = (i: number, j: number, patch: Partial<DraftChoice>) =>
    setGroups((gs) => gs.map((g, k) => (k === i ? { ...g, choices: g.choices.map((c, m) => (m === j ? { ...c, ...patch } : c)) } : g)));

  const payload = JSON.stringify({ name, tag, category, short, description, base, published, groups });

  return (
    <form action={action} className="form editor">
      <input type="hidden" name="slug" value={product?.slug ?? ""} />
      <input type="hidden" name="product" value={payload} />

      <fieldset>
        <legend>O produto</legend>
        <label>Nome<input value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} placeholder="Ex.: Sketchbook A5 capa de tecido" /></label>
        <div className="f2">
          <label>Preço base (R$)<input value={base} onChange={(e) => setBase(e.target.value)} required inputMode="decimal" placeholder="0,00" /></label>
          <label>Etiqueta <small>(aparece acima do nome)</small><input value={tag} onChange={(e) => setTag(e.target.value)} maxLength={30} placeholder="Ex.: Para aquarela" /></label>
        </div>
        <label>Categoria<select value={category} onChange={(e) => setCategory(e.target.value)}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>Frase curta <small>(aparece no cartão da loja)</small><input value={short} onChange={(e) => setShort(e.target.value)} maxLength={160} /></label>
        <label>Descrição<textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={800} /></label>
        <label>Foto principal {product && <small>(deixe vazio para manter a atual)</small>}
          <input
            type="file"
            name="image"
            accept="image/jpeg,image/png,image/webp"
            required={!product}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f && f.size > 4 * 1024 * 1024) {
                setFileErr(`Essa foto tem ${(f.size / 1048576).toFixed(1)} MB. O máximo é 4 MB: reduza o tamanho e escolha de novo.`);
                e.target.value = "";
                setPreview(null);
                return;
              }
              setFileErr("");
              setPreview(f ? URL.createObjectURL(f) : null);
            }}
          />
        </label>
        {fileErr && <p className="err" role="alert">{fileErr}</p>}
        {(preview || product?.image) && (
          <Image className="prev" src={preview ?? product!.image} alt="Foto do produto" width={160} height={160} unoptimized />
        )}
      </fieldset>

      <fieldset>
        <legend>Opções que o cliente escolhe</legend>
        <p className="muted" style={{ fontSize: ".95rem" }}>Ex.: o grupo “Tamanho” com as opções A6 e A5. Em cada opção, o “valor a mais” soma ao preço base (use negativo para desconto).</p>
        {groups.map((g, i) => (
          <div className="grp" key={i}>
            <div className="f2">
              <label>Nome do grupo<input value={g.label} onChange={(e) => setGroup(i, { label: e.target.value })} placeholder="Ex.: Papel" /></label>
              <label>Dica <small>(opcional)</small><input value={g.help ?? ""} onChange={(e) => setGroup(i, { help: e.target.value })} /></label>
            </div>
            {g.choices.map((c, j) => (
              <div className="opt" key={j}>
                <input aria-label="Nome da opção" value={c.label} onChange={(e) => setChoice(i, j, { label: e.target.value })} placeholder="Opção (ex.: A5)" />
                <input aria-label="Detalhe" value={c.hint ?? ""} onChange={(e) => setChoice(i, j, { hint: e.target.value })} placeholder="Detalhe (ex.: 14,8 × 21 cm)" />
                <input aria-label="Valor a mais em reais" value={c.add} onChange={(e) => setChoice(i, j, { add: e.target.value })} inputMode="decimal" placeholder="+ R$" />
                <span className="col">
                  <input type="color" aria-label="Cor" value={c.color ?? "#cccccc"} onChange={(e) => setChoice(i, j, { color: e.target.value })} style={{ opacity: c.color ? 1 : 0.35 }} />
                  {c.color && <button type="button" className="x" aria-label="Tirar cor" onClick={() => setChoice(i, j, { color: undefined })}>×</button>}
                </span>
                <button type="button" className="x" aria-label="Remover opção" onClick={() => setGroup(i, { choices: g.choices.filter((_, m) => m !== j) })}>🗑</button>
              </div>
            ))}
            <div className="gact">
              <button type="button" className="btn sm ghost" onClick={() => setGroup(i, { choices: [...g.choices, { id: "", label: "", add: "0" }] })}>+ Opção</button>
              <button type="button" className="btn sm ghost danger" onClick={() => setGroups((gs) => gs.filter((_, k) => k !== i))}>Remover grupo</button>
            </div>
          </div>
        ))}
        <button type="button" className="btn sm ghost" onClick={() => setGroups((gs) => [...gs, { id: "", label: "", choices: [{ id: "", label: "", add: "0" }] }])}>+ Novo grupo de opções</button>
      </fieldset>

      <fieldset>
        <legend>Publicação</legend>
        <label className="check"><input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} /> Publicado (aparece na loja)</label>
        <p className="muted" style={{ fontSize: ".92rem" }}>Desmarcado, o produto fica como rascunho: só você vê, no painel.</p>
      </fieldset>

      {state?.erro && <p className="err" role="alert">{state.erro}</p>}
      <div className="cta" style={{ marginTop: 0 }}>
        <button className="btn" disabled={pending}>{pending ? "Salvando…" : product ? "Salvar alterações" : "Criar produto"}</button>
        <Link href="/admin" className="btn ghost">Cancelar</Link>
      </div>
    </form>
  );
}
