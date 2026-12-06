import { Intro } from "@/components/Intro";
import { SiteHeader, SiteFooter } from "@/components/Chrome";
import { CatalogProvider } from "@/components/CatalogProvider";
import { getCatalog } from "@/lib/store";

/* A loja lê o catálogo a cada visita, para que mudanças feitas no painel apareçam na hora. */
export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const cat = await getCatalog();
  return (
    <CatalogProvider products={cat.products.filter((p) => p.published)}>
      <Intro />
      {!cat.pricesConfirmed && <div className="demo">Versão de demonstração: preços, tamanhos e prazos são exemplos até o ateliê confirmar.</div>}
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </CatalogProvider>
  );
}
