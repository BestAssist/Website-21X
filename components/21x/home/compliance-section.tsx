import Image from "next/image";
import { COMPLIANCE_SECTION } from "@/data/home-21x";
import { Section } from "../ui";

export default function ComplianceSection() {
  return (
    <Section id="security" className="pt-0! md:pt-0! lg:pt-0!" innerClassName="flex flex-col gap-10 lg:gap-12">
      <h2 className="text-h5 md:text-h4 lg:text-h3 text-primary text-center">{COMPLIANCE_SECTION.title}</h2>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {COMPLIANCE_SECTION.badges.map((badge) => (
          <li key={badge.name} className="bg-primary border-primary flex items-center gap-3.5 rounded-2xl border p-5 lg:h-[108px]">
            <Image src={badge.seal} alt={badge.sealAlt} width={56} height={56} className="size-14 shrink-0 object-contain" />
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
