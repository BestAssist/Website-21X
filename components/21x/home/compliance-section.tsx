import Image from "next/image";
import { COMPLIANCE_SECTION } from "@/data/home-21x";
import { cn } from "@/lib/utils";
import { CARD_HOVER, Section, TITLE_SECTION } from "../ui";

/** On the homepage it follows a white section and joins it (no top padding); after the industry story it keeps its own. */
export default function ComplianceSection({ joined = true, title = COMPLIANCE_SECTION.title }: { joined?: boolean; title?: string }) {
  return (
    <Section id="security" className={cn(joined && "pt-0! md:pt-0! lg:pt-0!")} innerClassName="flex flex-col gap-10 lg:gap-12">
      <h2 className={cn(TITLE_SECTION, "text-primary text-center")}>{title}</h2>
      <ul className="grid gap-6 md:grid-cols-3">
        {COMPLIANCE_SECTION.badges.map((badge) => (
          <li key={badge.name} className={cn("group bg-primary border-primary flex items-center gap-3.5 rounded-2xl border p-5 md:flex-col md:items-start lg:h-[108px] lg:flex-row lg:items-center", CARD_HOVER)}>
            {/* On hover the seal turns once around its vertical axis like a coin. */}
            <span className="size-14 shrink-0 [perspective:420px]">
              <span className="coin-turn relative block size-full">
                <Image src={badge.seal} alt={badge.sealAlt} width={56} height={56} className="coin-face absolute inset-0 size-14 object-contain" />
                <Image src={badge.seal} alt="" width={56} height={56} className="coin-face coin-back absolute inset-0 size-14 object-contain" />
              </span>
            </span>
            <div className="flex flex-col gap-0.5">
              <p className="text-body-md text-primary font-semibold">{badge.name}</p>
              <p className="text-body-sm text-secondary">{badge.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
