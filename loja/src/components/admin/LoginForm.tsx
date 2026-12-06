"use client";
import { useActionState } from "react";
import { login, type Result } from "@/app/(admin)/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<Result, FormData>(login, null);
  return (
    <form action={action} className="form">
      <label>Usuário<input name="email" type="text" required autoComplete="username" autoCapitalize="none" autoFocus /></label>
      <label>Senha<input name="senha" type="password" required autoComplete="current-password" /></label>
      {state?.erro && <p className="err" role="alert">{state.erro}</p>}
      <button className="btn block" disabled={pending}>{pending ? "Entrando…" : "Entrar"}</button>
    </form>
  );
}
