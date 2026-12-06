import { HeroE } from "@/components/home/HeroE";
import { Insta } from "@/components/home/Insta";
import { About } from "@/components/home/About";
import { getCatalog } from "@/lib/store";

export default async function HomeV3() {
  const products = (await getCatalog()).products.filter((p) => p.published);
  return (
    <>
      <HeroE products={products} />
      <Insta variant="a" />
      <About variant="b" />
    </>
  );
}
