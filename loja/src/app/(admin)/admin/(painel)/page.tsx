import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PricesToggle, RowControls } from "@/components/admin/RowControls";
import { isAdmin } from "@/lib/auth";
import { brl } from "@/lib/pricing";
import { canWrite, getCatalog, storageKind } from "@/lib/store";

export default async function Painel({ searchParams }: { searchParams: Promise<{ salvo?: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const [cat, sp] = [await getCatalog(), await searchParams];
  return (
    <>
      <div className="admhead">
        <div>
          <h1>Produtos</h1>
          <p className="muted">{cat.products.length} no catálogo · {cat.products.filter((p) => p.published).length} publicados · guardado em: {storageKind}</p>
        </div>
        <Link href="/admin/produtos/novo" className="btn">+ Novo produto</Link>
      </div>

      {sp.salvo && <p className="added" role="status">✓ Produto salvo.</p>}
      {!canWrite && <p className="err">Este servidor não consegue salvar. Cadastre <code>BLOB_READ_WRITE_TOKEN</code> (Vercel Blob) para editar produtos pelo painel.</p>}

      <div className="admtable">
        {cat.products.length === 0 && <p className="muted" style={{ padding: "2rem", textAlign: "center" }}>Nenhum produto ainda. Crie o primeiro.</p>}
        {cat.products.map((p) => (
          <div className="admrow" key={p.slug}>
            <div className="thumb"><Image src={p.image} alt="" width={64} height={64} unoptimized={!p.image.startsWith("/img/")} /></div>
            <div className="nm">
              <Link href={`/admin/produtos/${p.slug}`}><b>{p.name}</b></Link>
              <span className={`pill ${p.published ? "on" : ""}`}>{p.published ? "Publicado" : "Rascunho"}</span>
              <small className="muted">{p.groups.length} {p.groups.length === 1 ? "grupo" : "grupos"} de opções · {brl(p.base)}</small>
            </div>
            <RowControls slug={p.slug} base={p.base} published={p.published} name={p.name} />
          </div>
        ))}
      </div>

      <div className="admbox">
        <PricesToggle value={cat.pricesConfirmed} />
        <p className="muted" style={{ fontSize: ".92rem" }}>Enquanto estiver desligado, a loja mostra a faixa vermelha de “versão de demonstração”. Ligue quando os preços reais estiverem lançados.</p>
      </div>
    </>
  );
}
