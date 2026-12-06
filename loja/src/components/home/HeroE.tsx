import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { brl, fromPrice } from "@/lib/pricing";
import { HeroText } from "./HeroText";

/* Versão 3: título centralizado e uma esteira de produtos que corre sozinha. */
export function HeroE({ products }: { products: Product[] }) {
  const loop = [...products, ...products];
  return (
    <section id="inicio" className="heroE">
      <Image className="bigseal" src="/img/selo.svg" alt="" width={620} height={620} priority aria-hidden="true" />
      <div className="wrap"><HeroText center /></div>
      <div className="belt" aria-label="Nossos produtos">
        <div className="beltrack">
          {loop.map((p, k) => (
            <Link key={p.slug + k} href={`/loja/${p.slug}`} className="bc" aria-hidden={k >= products.length ? true : undefined} tabIndex={k >= products.length ? -1 : undefined}>
              <Image src={p.image} alt={k < products.length ? p.name : ""} width={240} height={240} unoptimized={!p.image.startsWith("/img/")} />
              <span className="n">{p.name}</span>
              <span className="p">A partir de {brl(fromPrice(p))}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
