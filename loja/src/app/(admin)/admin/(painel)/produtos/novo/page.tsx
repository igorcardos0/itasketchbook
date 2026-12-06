import { redirect } from "next/navigation";
import { ProductEditor } from "@/components/admin/ProductEditor";
import { isAdmin } from "@/lib/auth";

export default async function NovoProduto() {
  if (!(await isAdmin())) redirect("/admin/login");
  return (
    <>
      <h1>Novo produto</h1>
      <ProductEditor />
    </>
  );
}
