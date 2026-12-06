import { Steps } from "@/components/Steps";
import { CatalogView } from "@/components/CatalogView";
import { getCatalog } from "@/lib/store";

export const metadata = { title: "Catálogo · Itá Sketchbook" };

export default async function Loja({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const products = (await getCatalog()).products.filter((p) => p.published);
  return (
    <div className="wrap page">
      <Steps at={1} />
      <p className="eyebrow">Catálogo</p>
      <h1 style={{ marginTop: ".8rem" }} className="stitch">Escolha o seu caderno.</h1>
      <p className="sub">Tudo é feito à mão, em pequena quantidade. Navegue por categoria e personalize o seu.</p>
      <CatalogView products={products} initial={cat} />
    </div>
  );
}
