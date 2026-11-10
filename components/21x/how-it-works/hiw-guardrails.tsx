import { PRODUCT_GUARDRAILS } from "@/data/product-21x";
import { HiwIcon } from "./icons";
import { HiwHeader } from "./parts";

/** Built-in communication guardrails: six cards (icon, title, line) and the TCPA line under them. */
export default function HiwGuardrails() {
  const c = PRODUCT_GUARDRAILS;
  return (
    <section id="guardrails" className="px-global">
      <div className="max-w-global mx-auto flex flex-col items-center gap-10 md:gap-12">
        <HiwHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
        <ul className="rk-grid hiw-guardrails">
          {c.items.map((item) => (
            <li key={item.title} className="hiw-guardrail">
              <span className="hiw-tile">
                <HiwIcon name={item.icon} />
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="hiw-guardrail-title">{item.title}</span>
                <span className="hiw-guardrail-text">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="hiw-pill">
          <HiwIcon name="consent" className="text-brand size-4" />
          {c.note}
        </p>
      </div>
    </section>
  );
}
