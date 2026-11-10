import { PRODUCT_CAPTURE, PRODUCT_STEPS } from "@/data/product-21x";
import { HiwIcon } from "./icons";
import { HiwHeader, StepLabel } from "./parts";

/** "From first touch to booked appointment": the four steps as numbered cards. */
export function HiwSteps() {
  return (
    <section id="steps" className="px-global">
      <div className="max-w-global mx-auto flex flex-col items-center gap-10 md:gap-12">
        <HiwHeader
          eyebrow={PRODUCT_STEPS.eyebrow}
          title={PRODUCT_STEPS.title}
          subtitle={PRODUCT_STEPS.subtitle}
        />
        <ol className="rk-grid hiw-steps">
          {PRODUCT_STEPS.steps.map((step) => (
            <li key={step.number} className="hiw-step-card">
              <div className="hiw-step-card-top">
                <span className="hiw-tile">
                  <HiwIcon name={step.icon} />
                </span>
                <span className="hiw-step-card-num">{step.number}</span>
              </div>
              <p className="hiw-step-card-title">{step.title}</p>
              <p className="hiw-step-card-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 01 · Capture: the copy and points on the left, a live inbox of new leads from every source on the right. */
export function HiwCapture() {
  const c = PRODUCT_CAPTURE;
  return (
    <section id="capture" className="px-global">
      <div className="max-w-global hiw-capture mx-auto">
        <div className="hiw-capture-copy">
          <StepLabel step={c.step} label={c.label} />
          <h2 className="hiw-title">{c.title}</h2>
          <p className="hiw-subtitle">{c.text}</p>
          <ul className="hiw-points">
            {c.points.map((point) => (
              <li key={point}>
                <span className="hiw-check">
                  <HiwIcon name="check" className="size-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="hiw-inbox rk-card" aria-hidden>
          <p className="hiw-inbox-head">
            <span className="hiw-inbox-live">
              <span className="hiw-live-dot" />
              {c.inbox.title}
            </span>
            <span className="hiw-inbox-note">{c.inbox.note}</span>
          </p>
          <ul>
            {c.inbox.rows.map((row, index) => (
              <li key={row.source} style={{ ["--i" as string]: index }}>
                <span className="hiw-tile">
                  <HiwIcon name={row.icon} />
                </span>
                <span className="hiw-inbox-text">
                  <span className="hiw-inbox-source">{row.source}</span>
                  <span className="hiw-inbox-detail">{row.detail}</span>
                </span>
                <span className="hiw-inbox-status">{row.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
