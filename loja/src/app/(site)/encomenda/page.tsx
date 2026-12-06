import { CustomOrderForm } from "@/components/CustomOrderForm";

export const metadata = { title: "Encomenda sob medida · Itá Sketchbook" };

export default function Page() {
  return (
    <div className="narrow page">
      <p className="eyebrow">Encomenda sob medida</p>
      <h1 style={{ marginTop: ".8rem" }}>Uma peça única, feita para você.</h1>
      <p className="sub" style={{ marginBottom: "2rem" }}>Conte como imagina o seu caderno. O ateliê responde com as opções, o valor e o prazo.</p>
      <CustomOrderForm />
    </div>
  );
}
