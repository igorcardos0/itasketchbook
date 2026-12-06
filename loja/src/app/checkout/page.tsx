import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata = { title: "Finalizar pedido · Itá Sketchbook" };

export default function Page() {
  return (
    <div className="wrap page">
      <h1>Finalizar pedido</h1>
      <CheckoutForm />
    </div>
  );
}
