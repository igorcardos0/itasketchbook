import type { Metadata } from "next";
import { Alegreya, Alegreya_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader, SiteFooter } from "@/components/Chrome";
import { PRICES_CONFIRMED } from "@/lib/catalog";

const serif = Alegreya({ variable: "--font-serif", subsets: ["latin"], weight: ["500", "700"], style: ["normal", "italic"] });
const sans = Alegreya_Sans({ variable: "--font-sans", subsets: ["latin"], weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "Itá Sketchbook · Cadernos artesanais feitos à mão",
  description: "Cadernos de desenho e aquarela feitos à mão, ponto a ponto, em Salto. Escolha o papel, a capa e o acabamento.",
  icons: { icon: "/img/selo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {!PRICES_CONFIRMED && <div className="demo">Versão de demonstração: preços, tamanhos e prazos são exemplos até o ateliê confirmar.</div>}
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
