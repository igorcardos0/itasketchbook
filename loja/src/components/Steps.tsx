const STEPS = ["Escolher", "Personalizar", "Carrinho", "Entrega e Pix", "Pronto"];

/* Trilha da compra: mostra onde a pessoa está (1 a 5). */
export function Steps({ at }: { at: 1 | 2 | 3 | 4 | 5 }) {
  return (
    <ol className="trail" aria-label="Etapas da compra">
      {STEPS.map((s, i) => (
        <li key={s} className={i + 1 < at ? "done" : i + 1 === at ? "now" : ""} aria-current={i + 1 === at ? "step" : undefined}>
          <i>{i + 1 < at ? "✓" : i + 1}</i><span>{s}</span>
        </li>
      ))}
    </ol>
  );
}
