import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { brl, fromPrice } from "@/lib/pricing";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid3">
      {products.map((p) => (
        <Link key={p.slug} href={`/loja/${p.slug}`} className="pcard">
          <div className="ph"><Image src={p.image} alt="" width={420} height={315} unoptimized={!p.image.startsWith("/img/")} /></div>
          <div className="body">
            <span className="tag">{p.tag}</span>
            <h3>{p.name}</h3>
            <p>{p.short}</p>
            <p className="from">A partir de {brl(fromPrice(p))} · Personalizar →</p>
          </div>
        </Link>
      ))}
      <Link href="/encomenda" className="pcard">
        <div className="ph seal"><Image src="/img/selo.svg" alt="" width={260} height={260} /></div>
        <div className="body">
          <span className="tag">Sob medida</span>
          <h3>Encomenda especial</h3>
          <p>Uma peça única, do seu jeito: tamanho, papel, tecido e acabamento.</p>
          <p className="from">Peça um orçamento →</p>
        </div>
      </Link>
    </div>
  );
}
