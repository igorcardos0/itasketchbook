import type { Metadata } from "next";
import { Alegreya, Alegreya_Sans } from "next/font/google";
import "./globals.css";

const serif = Alegreya({ variable: "--font-serif", subsets: ["latin"], weight: ["500", "700"], style: ["normal", "italic"] });
const sans = Alegreya_Sans({ variable: "--font-sans", subsets: ["latin"], weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "Itá Sketchbook · Cadernos artesanais feitos à mão",
  description: "Cadernos de desenho e aquarela feitos à mão, ponto a ponto, em Salto. Escolha o papel, a capa e o acabamento.",
  icons: { icon: "/img/selo.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
