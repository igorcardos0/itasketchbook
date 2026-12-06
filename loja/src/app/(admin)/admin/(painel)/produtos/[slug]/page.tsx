import { notFound, redirect } from "next/navigation";
import { ProductEditor } from "@/components/admin/ProductEditor";
import { isAdmin } from "@/lib/auth";
import { getCatalog } from "@/lib/store";

export default async function EditarProduto({ params }: { params: Promise<{ slug: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const { slug } = await params;
  const p = (await getCatalog()).products.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <h1>Editar produto</h1>
      <ProductEditor product={p} />
    </>
  );
}
