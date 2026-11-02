import Header from "@/components/_common/header";
import CtaSection from "@/components/_common/cta-section";
import LeadCaptureHeader from "@/components/how-it-works/lead-capture-header";
import LeadCaptureSection from "@/components/how-it-works/lead-capture-section";
import MultiChannelSection from "@/components/how-it-works/multi-channel-section";
import StructuredConversationSection from "@/components/how-it-works/structured-conversation-section";
import IntelligentQualificationSection from "@/components/how-it-works/intelligent-qualification-section";
import PersistentFollowUpSection from "@/components/how-it-works/persistent-follow-up-section";
import CrmSynchronizationSection from "@/components/how-it-works/crm-synchronization-section";
import Separator from "@/components/_ui/separator";
import NoLeadsSection from "@/components/how-it-works/no-leads-section";
import HeroButtons from "@/components/how-it-works/hero-buttons";
import FooterSection from "@/components/_common/footer-section";
import type { Metadata } from "next";
import { getHowItWorksPage, getHowItWorksPageSeo } from "@/sanity/how-it-works";

const DEFAULT_METADATA = {
  title: "How It Works - Structurely",
  description:
    "See how Structurely captures, qualifies, and follows up with leads using AI across every channel.",
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getHowItWorksPageSeo();
  return {
    title: seo?.title || DEFAULT_METADATA.title,
    description: seo?.description || DEFAULT_METADATA.description,
  };
}

export default async function HowItWorks() {
  const page = await getHowItWorksPage();

  return (
    <>
      <main className="max-w-full overflow-x-clip">
        <Header />
        <LeadCaptureHeader content={page?.leadCaptureHeader ?? undefined} />
        <Separator />
        <LeadCaptureSection content={page?.leadCapture ?? undefined} />
        <Separator />
        <HeroButtons content={page?.heroButtons ?? undefined} />
        <MultiChannelSection content={page?.multiChannel ?? undefined} />
        <Separator />
        <StructuredConversationSection
          content={page?.structuredConversation ?? undefined}
        />
        <Separator />
        <IntelligentQualificationSection
          content={page?.intelligentQualification ?? undefined}
        />
        <Separator />
        <PersistentFollowUpSection content={page?.persistentFollowUp ?? undefined} />
        <Separator />
        <NoLeadsSection content={page?.noLeads ?? undefined} />
        <Separator />
        <CrmSynchronizationSection
          content={page?.crmSynchronization ?? undefined}
        />
        <Separator />
        <CtaSection />
        <FooterSection />
      </main>
    </>
  );
}
