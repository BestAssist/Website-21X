"use client";

import { useCallback, useEffect, useState } from "react";
import { HubSpotFormEmbed } from "@/components/_common/hubspot-form-embed";
import { GENERAL_AGENT_TAG, HIDE_TEST_AGENTS, TEST_AGENT_PATTERN, TRY_AGENTS, getTryAgent, type TryAgent } from "@/data/try-agents-21x";
import { cn } from "@/lib/utils";

/** The HubSpot field that decides which AI agent calls ("Choose Sample Simulation"). */
const AGENT_FIELD = "structurely_tag";

const agentSelect = (form: HTMLFormElement | null) => form?.querySelector<HTMLSelectElement>(`select[name="${AGENT_FIELD}"]`) ?? null;

const hasOption = (select: HTMLSelectElement, value: string) => Array.from(select.options).some((option) => option.value === value && !option.disabled);

/** The form option for an agent: its own, or the general demo agent when it has none (or it was taken out of the form). */
const tagFor = (agent: TryAgent, select: HTMLSelectElement) => (agent.tag && hasOption(select, agent.tag) ? agent.tag : GENERAL_AGENT_TAG);

/** HubSpot keeps its own copy of the field values: set the value the way typing would, then tell the form. */
function chooseOption(select: HTMLSelectElement, value: string) {
  const setValue = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")?.set;
  if (setValue) setValue.call(select, value);
  else select.value = value;
  select.dispatchEvent(new Event("input", { bubbles: true }));
  select.dispatchEvent(new Event("change", { bubbles: true }));
}

/**
 * Try the AI with an industry agent: a row of industry buttons above the HubSpot form. A button (or /try?agent=sports
 * from an industry page) pre-selects that agent in the form's "Choose Sample Simulation" field; picking another agent
 * in the form moves the highlight with it. See data/try-agents-21x.ts.
 */
export function TryAgentForm({ className, loadErrorMessage }: { className?: string; loadErrorMessage?: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [form, setForm] = useState<HTMLFormElement | null>(null);

  // The agent from the address, once: /try?agent=sports
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("agent");
    if (getTryAgent(id)) setSelected(id);
  }, []);

  const onFormReady = useCallback((ready: HTMLFormElement) => {
    const select = agentSelect(ready);
    if (select && HIDE_TEST_AGENTS) {
      // Hidden and disabled rather than removed: HubSpot draws the list itself and expects its options to stay.
      for (const option of Array.from(select.options)) {
        if (option.value && TEST_AGENT_PATTERN.test(option.textContent ?? "")) {
          option.hidden = true;
          option.disabled = true;
        }
      }
    }
    // Picking an agent in the form itself moves the highlight (an industry that uses the general agent keeps it).
    ready.addEventListener("change", (event) => {
      const target = event.target as HTMLSelectElement | null;
      if (target?.name !== AGENT_FIELD) return;
      setSelected((current) => {
        const currentAgent = getTryAgent(current);
        if (currentAgent && tagFor(currentAgent, target) === target.value) return current;
        return TRY_AGENTS.find((agent) => agent.tag === target.value)?.id ?? (target.value === GENERAL_AGENT_TAG ? "other" : null);
      });
    });
    setForm(ready);
  }, []);

  // The chosen agent goes into the form as soon as both are there.
  useEffect(() => {
    const select = agentSelect(form);
    const agent = getTryAgent(selected);
    if (!select || !agent) return;
    const tag = tagFor(agent, select);
    if (select.value !== tag && hasOption(select, tag)) chooseOption(select, tag);
  }, [form, selected]);

  return (
    <div className={className}>
      <div className="flex w-full flex-col items-center gap-3 pb-4">
        <p id="try-agent-label" className="text-center text-[0.875rem] leading-[1.5em] font-medium text-[#646464]">
          Choose the AI agent you want to talk to
        </p>
        <div role="radiogroup" aria-labelledby="try-agent-label" className="flex flex-wrap justify-center gap-2">
          {TRY_AGENTS.map((agent) => {
            const active = agent.id === selected;
            return (
              <button
                key={agent.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelected(agent.id)}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-[0.875rem] leading-[1.25em] font-medium transition-colors duration-200",
                  active ? "border-[#009b49] bg-[#009b49] text-white" : "border-[#E5E7EB] bg-white text-[#202020] hover:border-[#009b49] hover:text-[#009b49]",
                )}
              >
                {agent.label}
              </button>
            );
          })}
        </div>
      </div>
      <HubSpotFormEmbed variant="tryContact" className="flex w-full flex-col items-center" loadErrorMessage={loadErrorMessage} onFormReady={onFormReady} />
    </div>
  );
}
