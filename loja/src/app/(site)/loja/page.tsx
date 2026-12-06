import { ProductGrid } from "@/components/ProductGrid";
import { getCatalog } from "@/lib/store";

export const metadata = { title: "Cadernos · Itá Sketchbook" };

export default async function Loja() {
  const products = (await getCatalog()).products.filter((p) => p.published);
  return (
    <div className="wrap page">
      <p className="eyebrow">A loja</p>
      <h1 style={{ marginTop: ".8rem" }}>Escolha o seu caderno.</h1>
      <p className="sub" style={{ marginBottom: "-1rem" }}>Todos são feitos à mão, em pequena quantidade. Escolha o tamanho, o papel e a capa.</p>
      <ProductGrid products={products} />
    </div>
  );
}
