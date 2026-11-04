import Image from "next/image";
import { COMPLIANCE_SECTION } from "@/data/home-21x";
import { cn } from "@/lib/utils";
import { CARD_HOVER, Section, TITLE_SECTION } from "../ui";

/** Each seal turns at its own speed, so they never move in step. */
const COIN_TURN = ["5.2s", "6.8s", "4.4s", "7.6s"];
const COIN_DELAY = ["0s", "-2.1s", "-0.9s", "-3.4s"];

export default function ComplianceSection() {
  return (
    <Section id="security" className="pt-0! md:pt-0! lg:pt-0!" innerClassName="flex flex-col gap-10 lg:gap-12">
      <h2 className={cn(TITLE_SECTION, "text-primary text-center")}>{COMPLIANCE_SECTION.title}</h2>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {COMPLIANCE_SECTION.badges.map((badge, index) => (
          <li key={badge.name} className={cn("bg-primary border-primary flex items-center gap-3.5 rounded-2xl border p-5 lg:h-[108px]", CARD_HOVER)}>
            {/* The seal turns around its vertical axis like a coin; each seal at its own pace. */}
            <span className="size-14 shrink-0 [perspective:420px]">
              <span className="coin-turn relative block size-full" style={{ animationDuration: COIN_TURN[index], animationDelay: COIN_DELAY[index] }}>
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
