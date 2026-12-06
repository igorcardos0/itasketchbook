import Link from "next/link";
import { Steps } from "@/components/Steps";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata = { title: "Finalizar pedido · Itá Sketchbook" };

export default function Page() {
  return (
    <div className="wrap page">
      <Steps at={4} />
      <Link href="/carrinho" className="back">← Voltar ao carrinho</Link>
      <h1>Finalizar pedido</h1>
      <CheckoutForm />
    </div>
  );
}
