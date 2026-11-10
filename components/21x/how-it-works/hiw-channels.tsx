import { PRODUCT_CONVERSE } from "@/data/product-21x";
import { HiwIcon } from "./icons";
import { HiwHeader } from "./parts";

/** 02 · Converse: one card per channel with its line, and the engine under the hood as chips. */
export default function HiwChannels() {
  const c = PRODUCT_CONVERSE;
  return (
    <section id="channels" className="px-global">
      <div className="max-w-global mx-auto flex flex-col items-center gap-10 md:gap-12">
        <HiwHeader
          step={{ step: c.step, label: c.label }}
          title={c.title}
          subtitle={c.subtitle}
        />
        <ul className="rk-grid hiw-channels">
          {c.channels.map((channel) => (
            <li key={channel.name} className="hiw-channel">
              <span className="hiw-tile">
                <HiwIcon name={channel.icon} className="size-6" />
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="hiw-channel-name">{channel.name}</span>
                <span className="hiw-channel-text">{channel.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="hiw-engine">
          <span className="hiw-engine-label">{c.engineLabel}</span>
          {c.engine.map((item) => (
            <span key={item} className="hiw-engine-chip">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
