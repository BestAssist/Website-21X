import type { CSSProperties } from "react";
import { PRODUCT_ENGAGE } from "@/data/product-21x";
import { HiwIcon } from "./icons";
import { HiwHeader } from "./parts";

/**
 * 04 · Engage and sync: the follow-up as a timeline (each stop with its time and what happened,
 * lighting up in turn with a soft light travelling down the line, ending on the booked
 * appointment) beside the CRM record it fills, and how 21X connects to the CRM.
 */
export default function HiwAct() {
  const c = PRODUCT_ENGAGE;
  const last = c.timeline.length - 1;
  return (
    <section id="engage-and-sync" className="px-global">
      <div className="max-w-global mx-auto flex flex-col items-center gap-12">
        <HiwHeader
          step={{ step: c.step, label: c.label }}
          title={c.title}
          subtitle={c.subtitle}
        />
        <div className="hiw-act">
          <div
            className="rk-flow rk-flow-vertical hiw-timeline"
            style={
              { ["--rk-steps" as string]: c.timeline.length } as CSSProperties
            }
          >
            <ol className="rk-flow-list">
              {c.timeline.map((stop, index) => (
                <li
                  key={stop.title}
                  className="rk-flow-step"
                  style={{ ["--i" as string]: index } as CSSProperties}
                >
                  <span className="rk-flow-dot" aria-hidden>
                    {index === last ? (
                      <HiwIcon name="check" className="size-4" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span className="hiw-timeline-text">
                    <span className="hiw-timeline-head">
                      <span className="rk-flow-label">{stop.title}</span>
                      <span className="hiw-timeline-time">{stop.time}</span>
                    </span>
                    <span className="hiw-timeline-desc">{stop.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="hiw-record rk-card" aria-hidden>
            <p className="hiw-record-head">
              <span>{c.record.title}</span>
              <span className="hiw-record-synced">
                <HiwIcon name="sync" className="size-3.5" />
                {c.record.synced}
              </span>
            </p>
            <dl>
              {c.record.rows.map(([label, value]) => (
                <div key={label} className="hiw-record-row">
                  <dt>{label}</dt>
                  <dd
                    className={
                      label === "Status" ? "hiw-record-status" : undefined
                    }
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="hiw-pill">
          <HiwIcon name="sync" className="text-brand size-4" />
          {c.note}
        </p>
      </div>
    </section>
  );
}
