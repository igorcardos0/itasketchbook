"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* Provisório: só para comparar as versões da página inicial. */
export function VersionSwitch() {
  const path = usePathname();
  const items = [["/", "1"], ["/v2", "2"], ["/v3", "3"]];
  if (!items.some(([h]) => h === path)) return null;
  return (
    <div className="vswitch" aria-label="Comparar versões da página inicial">
      <small>Versão</small>
      {items.map(([h, n]) => <Link key={h} href={h} className={path === h ? "on" : ""}>{n}</Link>)}
    </div>
  );
}
