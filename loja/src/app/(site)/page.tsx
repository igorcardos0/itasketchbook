import { HeroE } from "@/components/home/HeroE";
import { Insta } from "@/components/home/Insta";
import { About } from "@/components/home/About";
import { DotNav } from "@/components/DotNav";
import { getCatalog } from "@/lib/store";

/* Página inicial: vitrine animada, Instagram e sobre o ateliê. */
export default async function Home() {
  const products = (await getCatalog()).products.filter((p) => p.published);
  return (
    <>
      <HeroE products={products} />
      <Insta variant="a" id="instagram" />
      <About variant="b" id="sobre" />
      <DotNav />
    </>
  );
}
