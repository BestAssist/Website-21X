import { LIVE_CALL_FIELD, SITE_LINKS } from "@/data/home-21x";
import type { IndustryPage } from "@/data/industries-21x";
import { getIndustryAgent, SHOW_INDUSTRY_AGENT_BUTTONS, tryAgentHref } from "@/data/try-agents-21x";
import { cn } from "@/lib/utils";
import { LiveCallField } from "../live-call-field";
import { Reveal } from "../reveal";
import { ButtonLink, CARD_HOVER, Section, SectionHeader } from "../ui";
import { ChannelIcon } from "./chat";
import { ConversationMedia } from "./conversation-media";
import { FeaturedVoiceDemo } from "./voice-call-player";

/**
 * The industry's three examples: Voice, RCS and SMS, the best one of each, with a 9:16 video under every card (Khalid,
 * 11/17 5:24 pm). The videos are being made; until each one arrives its frame shows the exchange it will cover. Tablets
 * put the video beside the text, phones and laptops under it. With the live call field on (Khalid, 11/17), the cards
 * drop "Hear a live AI call" and the live call pill sits under them.
 */
export default function ConversationsSection({ industry }: { industry: IndustryPage }) {
  const { conversations } = industry;
  // The live call comes from this industry's agent (Try the AI with it already picked).
  const liveCallHref = SHOW_INDUSTRY_AGENT_BUTTONS ? tryAgentHref(getIndustryAgent(industry.slug)) : SITE_LINKS.liveCall;
  return (
    <Section id="conversations" innerClassName="flex flex-col gap-10 md:gap-12 lg:gap-14">
      <SectionHeader title={conversations.title} subtitle={conversations.subtitle} subtitleClassName="max-w-[720px]" />
      <FeaturedVoiceDemo industry={industry.slug} />
      <Reveal className="grid gap-6 lg:grid-cols-3">
        {conversations.items.map((item, index) => (
          <article
            key={item.title}
            className={cn(
              "rv rv-up bg-primary border-primary hover:border-brand-200 flex flex-col gap-6 rounded-3xl border p-6 md:flex-row md:items-center md:p-7 lg:flex-col lg:items-stretch",
              CARD_HOVER,
            )}
            style={{ ["--rv-delay" as string]: `${index * 0.15}s` }}
          >
            <div className="flex flex-1 flex-col gap-4">
              <p className="bg-brand-soft text-brand flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-body-xs font-semibold">
                <ChannelIcon channel={item.channel} />
                {item.channel}
              </p>
              <h3 className="text-h6 text-primary font-semibold">{item.title}</h3>
              <p className="text-body-md text-secondary">{item.text}</p>
              {item.link === false || LIVE_CALL_FIELD.show ? null : (
                <ButtonLink href={liveCallHref} variant="tertiary" className="w-fit">
                  Hear a live AI call
                </ButtonLink>
              )}
            </div>
            <ConversationMedia item={item} />
          </article>
        ))}
      </Reveal>
      {LIVE_CALL_FIELD.show ? (
        <div className="flex justify-center">
          <LiveCallField />
        </div>
      ) : null}
    </Section>
  );
}
