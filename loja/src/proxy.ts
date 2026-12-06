import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, verifyToken } from "@/lib/auth";

/* Primeira barreira do painel. Cada página e cada ação do painel confere o login de novo por conta própria. */
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const res = pathname === "/admin/login" || (await verifyToken(req.cookies.get(COOKIE)?.value))
    ? NextResponse.next()
    : NextResponse.redirect(new URL("/admin/login", req.url));
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
