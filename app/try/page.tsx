import "@/components/_common/form.css";

import ReskinLayout from "@/components/21x/reskin-layout";
import ReskinHero from "@/components/21x/reskin-hero";
import { RESKIN_SCENES } from "@/components/21x/reskin-scenes";
import CustomersSection from "@/components/21x/home/customers-section";
import ContactSection from "@/components/partners/contact-section";
import type { Metadata } from "next";
import { getTryPage, getTryPageSeo } from "@/sanity/try";
import { SHOW_AGENT_PICKER } from "@/data/try-agents-21x";

const DEFAULT_METADATA = {
  title: "Try the AI - Structurely",
  description:
    "Try the AI to see how Structurely automates lead qualification and follow-up with AI.",
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getTryPageSeo();
  return {
    title: seo?.title || DEFAULT_METADATA.title,
    description: seo?.description || DEFAULT_METADATA.description,
  };
}

export default async function TryPage() {
  const page = await getTryPage();

  return (
    <ReskinLayout closingCta>
      <ReskinHero left={RESKIN_SCENES.left} split={{ top: "44rem" }} dark="indigo">
        <ContactSection content={page?.contact ?? undefined} agentPicker={SHOW_AGENT_PICKER} />
      </ReskinHero>
      <div className="design-21x rk-flush">
        <CustomersSection />
      </div>
    </ReskinLayout>
  );
}
