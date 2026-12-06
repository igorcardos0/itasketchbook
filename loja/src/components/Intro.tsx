"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

/* Abertura da loja: o selo gira enquanto "carrega", depois a capa se abre como um caderno.
   Aparece uma vez por visita e é pulada para quem pede menos movimento. */
export function Intro() {
  const [phase, setPhase] = useState<"on" | "open" | "off">("on");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const skip = sessionStorage.getItem("ita-intro") === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (skip) { const t = setTimeout(() => setPhase("off"), 0); return () => clearTimeout(t); }
    document.documentElement.classList.add("lock");
    const start = performance.now();
    const total = 2600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total);
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const a = setTimeout(() => setPhase("open"), total + 250);
    const b = setTimeout(() => { sessionStorage.setItem("ita-intro", "1"); setPhase("off"); document.documentElement.classList.remove("lock"); }, total + 1500);
    return () => { cancelAnimationFrame(raf); clearTimeout(a); clearTimeout(b); document.documentElement.classList.remove("lock"); };
  }, []);

  if (phase === "off") return null;
  return (
    <div className={`intro ${phase}`} aria-hidden="true">
      <div className="half l" />
      <div className="half r" />
      <div className="mid">
        <div className="sealwrap">
          <svg className="ring" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" className="track" />
            <circle cx="50" cy="50" r="48" className="bar" style={{ strokeDashoffset: 301.6 * (1 - pct / 100) }} />
          </svg>
          <Image className="spin" src="/img/selo-creme.svg" alt="" width={260} height={260} priority />
        </div>
        <p className="line">Feito à mão, ponto a ponto<span className="n">{pct}%</span></p>
      </div>
    </div>
  );
}
