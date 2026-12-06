import { HeroC } from "@/components/home/HeroC";
import { Insta } from "@/components/home/Insta";
import { About } from "@/components/home/About";
import { getCatalog } from "@/lib/store";

export default async function HomeV3() {
  const products = (await getCatalog()).products.filter((p) => p.published);
  return (
    <>
      <HeroC products={products} />
      <Insta variant="c" />
      <About variant="c" />
    </>
  );
}
