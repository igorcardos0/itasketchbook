import { CartView } from "@/components/CartView";

export const metadata = { title: "Carrinho · Itá Sketchbook" };

export default function Page() {
  return (
    <div className="wrap page">
      <h1>Seu carrinho</h1>
      <CartView />
    </div>
  );
}
