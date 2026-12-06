import "server-only";
import { cookies } from "next/headers";

/* Login do painel: um e-mail e uma senha definidos em variáveis de ambiente
   (ADMIN_EMAIL, ADMIN_PASSWORD) e uma chave para assinar a sessão (ADMIN_SECRET, 32+ caracteres).
   A sessão é um cookie assinado (HMAC-SHA256), httpOnly, que vale 7 dias. Nada de senha no cookie. */
export const COOKIE = "ita_admin";

/* ⚠ ACESSO DE TESTE (temporário): sem variáveis de ambiente, vale admin / admin123.
   Antes de divulgar o site, defina ADMIN_EMAIL, ADMIN_PASSWORD e ADMIN_SECRET na Vercel: elas passam a valer e o acesso de teste some. */
const DEMO = { email: "admin", password: "admin123", secret: "ita-sketchbook-acesso-de-teste-troque-isto" };
const cfg = () => ({
  email: process.env.ADMIN_EMAIL || DEMO.email,
  password: process.env.ADMIN_PASSWORD || DEMO.password,
  secret: (process.env.ADMIN_SECRET && process.env.ADMIN_SECRET.length >= 32 ? process.env.ADMIN_SECRET : DEMO.secret),
});
export const isDemoAccess = () => !(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD);
const MAX_AGE = 60 * 60 * 24 * 7;

export const authConfigured = () => true;

const enc = new TextEncoder();
const b64 = (buf: ArrayBuffer) => Buffer.from(buf).toString("base64url");

async function sign(data: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(cfg().secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}

/* Comparação em tempo constante, para não vazar quanto da senha está certo. */
export function safeEqual(a: string, b: string) {
  const x = enc.encode(a), y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export async function checkCredentials(email: string, password: string) {
  if (!authConfigured()) return false;
  const okEmail = safeEqual(email.trim().toLowerCase(), cfg().email.trim().toLowerCase());
  const okPass = safeEqual(password, cfg().password);
  return okEmail && okPass;
}

export async function startSession() {
  const exp = Date.now() + MAX_AGE * 1000;
  const body = String(exp);
  (await cookies()).set(COOKIE, `${body}.${await sign(body)}`, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/* Confere a assinatura e a validade do cookie. Usado pelo painel e pelo proxy. */
export async function verifyToken(v: string | undefined) {
  if (!authConfigured() || !v) return false;
  const [exp, sig] = v.split(".");
  if (!exp || !sig || !(Number(exp) > Date.now())) return false;
  return safeEqual(sig, await sign(exp));
}

export async function isAdmin() {
  return verifyToken((await cookies()).get(COOKIE)?.value);
}
