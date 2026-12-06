import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { brl, fromPrice } from "@/lib/pricing";
import { HeroText } from "./HeroText";

/* Versão 3: vitrine. Título centralizado e os produtos já aparecem em leque, com preço e link. */
export function HeroC({ products }: { products: Product[] }) {
  const top = products.slice(0, 3);
  return (
    <section id="inicio" className="heroC">
      <Image className="bigseal" src="/img/selo.svg" alt="" width={620} height={620} priority aria-hidden="true" />
      <div className="wrap">
        <HeroText center />
        <div className="fan">
          {top.map((p, i) => (
            <Link key={p.slug} href={`/loja/${p.slug}`} className="fc" style={{ ["--i" as string]: i - 1 }}>
              <Image src={p.image} alt="" width={260} height={260} unoptimized={!p.image.startsWith("/img/")} />
              <span className="n">{p.name}</span>
              <span className="p">A partir de {brl(fromPrice(p))}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
