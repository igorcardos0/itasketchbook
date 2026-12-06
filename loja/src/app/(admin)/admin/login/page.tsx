import Image from "next/image";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { isDemoAccess, isAdmin } from "@/lib/auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="login">
      <div className="box">
        <Image src="/img/selo-creme.svg" alt="Itá Sketchbook" width={96} height={96} priority />
        <h1>Painel do ateliê</h1>
        <LoginForm />
        {isDemoAccess() && <p className="hint">Acesso de teste: usuário <b>admin</b> · senha <b>admin123</b></p>}
      </div>
    </div>
  );
}
