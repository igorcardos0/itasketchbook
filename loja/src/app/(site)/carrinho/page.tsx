import { Steps } from "@/components/Steps";
import { CartView } from "@/components/CartView";

export const metadata = { title: "Carrinho · Itá Sketchbook" };

export default function Page() {
  return (
    <div className="wrap page">
      <Steps at={3} />
      <h1>Seu carrinho</h1>
      <CartView />
    </div>
  );
}
