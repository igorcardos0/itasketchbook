"use client";
import Image from "next/image";
import { useRef } from "react";

/* Colagem do hero: as fotos seguem o mouse em profundidades diferentes e o selo tem um anel de texto girando. */
export function HeroArt() {
  const box = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    box.current!.style.setProperty("--mx", String(x));
    box.current!.style.setProperty("--my", String(y));
  };
  const leave = () => { box.current!.style.setProperty("--mx", "0"); box.current!.style.setProperty("--my", "0"); };
  return (
    <div ref={box} className="collage art" onPointerMove={move} onPointerLeave={leave} aria-hidden="true">
      <figure className="photo p1" style={{ ["--d" as string]: 26 }}><Image src="/img/caderno-floral.jpg" alt="" width={200} height={267} /></figure>
      <figure className="photo p2" style={{ ["--d" as string]: -18 }}><Image src="/img/costura-rosa.jpg" alt="" width={200} height={267} /></figure>
      <figure className="photo p3" style={{ ["--d" as string]: 40 }}><Image src="/img/demo-bolso.jpg" alt="" width={200} height={200} /></figure>
      <div className="sealstack" style={{ ["--d" as string]: -8 }}>
        <svg className="textring" viewBox="0 0 200 200">
          <defs><path id="c" d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" /></defs>
          <text><textPath href="#c">feito à mão · ponto a ponto · folha por folha · feito à mão · ponto a ponto · folha por folha ·</textPath></text>
        </svg>
        <Image className="seal" src="/img/selo.svg" alt="" width={248} height={248} priority />
      </div>
      <span className="needle" />
    </div>
  );
}
