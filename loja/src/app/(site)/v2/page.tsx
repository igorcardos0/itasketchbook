import { HeroD } from "@/components/home/HeroD";
import { Insta } from "@/components/home/Insta";
import { About } from "@/components/home/About";
import { getCatalog } from "@/lib/store";

export default async function HomeV2() {
  const products = (await getCatalog()).products.filter((p) => p.published);
  return (
    <>
      <HeroD products={products} />
      <Insta variant="b" id="instagram" />
      <About variant="a" id="sobre" />
    </>
  );
}
