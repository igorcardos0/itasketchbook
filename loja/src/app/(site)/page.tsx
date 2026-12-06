import { HeroText } from "@/components/home/HeroText";
import { HeroArt } from "@/components/HeroArt";
import { Insta } from "@/components/home/Insta";
import { About } from "@/components/home/About";

/* Versão 1: texto à esquerda, fotos dos cadernos e selo à direita. */
export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <HeroText />
        <HeroArt />
      </section>
      <Insta variant="a" />
      <About variant="a" />
    </>
  );
}
