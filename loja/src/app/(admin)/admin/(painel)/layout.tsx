import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { logout } from "../actions";
import { isAdmin } from "@/lib/auth";

export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");
  return (
    <>
      <header className="admbar">
        <div className="wrap">
          <Link href="/admin" className="b"><Image src="/img/selo-creme.svg" alt="" width={36} height={36} />Painel · Itá Sketchbook</Link>
          <nav>
            <Link href="/" target="_blank">Ver a loja ↗</Link>
            <form action={logout}><button type="submit">Sair</button></form>
          </nav>
        </div>
      </header>
      <div className="wrap admmain">{children}</div>
    </>
  );
}
