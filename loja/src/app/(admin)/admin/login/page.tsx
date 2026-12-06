import Image from "next/image";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { authConfigured, isAdmin } from "@/lib/auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="login">
      <div className="box">
        <Image src="/img/selo-creme.svg" alt="Itá Sketchbook" width={96} height={96} priority />
        <h1>Painel do ateliê</h1>
        {authConfigured() ? (
          <LoginForm />
        ) : (
          <p className="err">O login ainda não foi configurado. Defina <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code> e <code>ADMIN_SECRET</code> (veja <code>.env.example</code>) e reinicie.</p>
        )}
      </div>
    </div>
  );
}
