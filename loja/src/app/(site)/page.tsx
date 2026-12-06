import { HeroC } from "@/components/home/HeroC";
import { Insta } from "@/components/home/Insta";
import { About } from "@/components/home/About";
import { getCatalog } from "@/lib/store";

/* Versão 1 (escolhida): título centralizado e os produtos em leque. */
export default async function Home() {
  const products = (await getCatalog()).products.filter((p) => p.published);
  return (
    <>
      <HeroC products={products} />
      <Insta variant="c" id="instagram" />
      <About variant="c" id="sobre" />
    </>
  );
}
