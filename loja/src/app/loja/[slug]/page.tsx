import { notFound } from "next/navigation";
import { Configurator } from "@/components/Configurator";
import { PRODUCTS, findProduct } from "@/lib/catalog";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = findProduct((await params).slug);
  return { title: p ? `${p.name} · Itá Sketchbook` : "Itá Sketchbook" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = findProduct((await params).slug);
  if (!p) notFound();
  return <Configurator product={p} />;
}
