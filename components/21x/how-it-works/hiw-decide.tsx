import { PRODUCT_DECIDE } from "@/data/product-21x";
import { HiwIcon } from "./icons";
import { HiwHeader } from "./parts";

/**
 * 03 · Decide, on the dark navy section: the signals 21X reads, a live example (a customer message
 * turning into the next best action, where it was routed and the CRM update), and the routing
 * actions, with a highlight moving through them one at a time.
 */
export default function HiwDecide() {
  const c = PRODUCT_DECIDE;
  return (
    <section id="decide" className="px-global">
      <div className="max-w-global mx-auto flex flex-col items-center gap-12">
        <HiwHeader
          step={{ step: c.step, label: c.label }}
          title={c.title}
          subtitle={c.subtitle}
        />
        <div className="hiw-decide">
          <div>
            <p className="hiw-col-label">{c.signalsLabel}</p>
            <ul className="hiw-signals">
              {c.signals.map((signal) => (
                <li key={signal.name} className="rk-signal hiw-signal">
                  <span className="hiw-tile hiw-tile-dark">
                    <HiwIcon name={signal.icon} />
                  </span>
                  <span className="flex flex-col">
                    <span className="hiw-signal-name">{signal.name}</span>
                    <span className="hiw-signal-detail">{signal.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* A live example; the conversation is a sample. */}
          <div className="hiw-live" aria-hidden>
            <p className="hiw-live-head">
              <span className="hiw-live-dot" />
              {c.live.head}
            </p>
            <p className="hiw-live-msg">{c.live.message}</p>
            <p className="hiw-live-label">{c.live.nextLabel}</p>
            <p className="hiw-live-next">
              <HiwIcon name="target" className="size-4" />
              {c.live.next}
            </p>
            <dl className="hiw-live-rows">
              {c.live.rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="hiw-col-label">{c.actionsLabel}</p>
            <ul className="rk-actions hiw-actions">
              {c.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
