import { HeroB } from "@/components/home/HeroB";
import { Insta } from "@/components/home/Insta";
import { About } from "@/components/home/About";

export default function HomeV2() {
  return (
    <>
      <HeroB />
      <Insta variant="b" />
      <About variant="b" />
    </>
  );
}
