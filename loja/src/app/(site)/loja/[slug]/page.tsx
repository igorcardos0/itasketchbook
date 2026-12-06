import { notFound } from "next/navigation";
import { Configurator } from "@/components/Configurator";
import { getCatalog } from "@/lib/store";

const find = async (slug: string) => (await getCatalog()).products.find((p) => p.slug === slug && p.published);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await find((await params).slug);
  return { title: p ? `${p.name} · Itá Sketchbook` : "Itá Sketchbook" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await find((await params).slug);
  if (!p) notFound();
  return <Configurator product={p} />;
}
