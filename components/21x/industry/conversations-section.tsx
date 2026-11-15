import { SITE_LINKS } from "@/data/home-21x";
import type { IndustryPage } from "@/data/industries-21x";
import { getIndustryAgent, SHOW_INDUSTRY_AGENT_BUTTONS, tryAgentHref } from "@/data/try-agents-21x";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal";
import { ButtonLink, CARD_HOVER, Section, SectionHeader } from "../ui";
import { ChannelIcon } from "./chat";
import { ConversationExampleButton } from "./conversation-example";
import { CardVoiceCall } from "./voice-call-player";

/**
 * Three real scenarios for the industry, each with its channel and a link to hear a live AI call; a card with a recorded
 * example opens it instead, and a card can go without the link (Khalid, 11/12). A Voice card with a recorded call
 * plays it on the card (data/voice-calls-21x.ts).
 */
export default function ConversationsSection({ industry }: { industry: IndustryPage }) {
  const { conversations } = industry;
  // The live call comes from this industry's agent (Try the AI with it already picked).
  const liveCallHref = SHOW_INDUSTRY_AGENT_BUTTONS ? tryAgentHref(getIndustryAgent(industry.slug)) : SITE_LINKS.liveCall;
  return (
    <Section id="conversations" innerClassName="flex flex-col gap-10 md:gap-12 lg:gap-14">
      <SectionHeader title={conversations.title} subtitle={conversations.subtitle} subtitleClassName="max-w-[720px]" />
      <Reveal className="grid gap-6 lg:grid-cols-3">
        {conversations.items.map((item, index) => (
          <article
            key={item.title}
            className={cn("rv rv-up bg-primary border-primary hover:border-brand-200 flex flex-col gap-4 rounded-3xl border p-7", CARD_HOVER)}
            style={{ ["--rv-delay" as string]: `${index * 0.15}s` }}
          >
            <p className="bg-brand-soft text-brand flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-body-xs font-semibold">
              <ChannelIcon channel={item.channel} />
              {item.channel}
            </p>
            <h3 className="text-h6 text-primary font-semibold">{item.title}</h3>
            <p className="text-body-md text-secondary flex-1">{item.text}</p>
            <CardVoiceCall industry={industry.slug} title={item.title} />
            {item.example ? (
              <ConversationExampleButton example={item.example} />
            ) : item.link === false ? null : (
              <ButtonLink href={liveCallHref} variant="tertiary" className="w-fit">
                Hear a live AI call
              </ButtonLink>
            )}
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
