import { Intro } from "@/components/Intro";
import Image from "next/image";
import { VersionSwitch } from "@/components/VersionSwitch";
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
      <div className="wm" aria-hidden="true"><Image src="/img/selo.svg" alt="" width={220} height={220} /></div>
      <VersionSwitch />
    </CatalogProvider>
  );
}
