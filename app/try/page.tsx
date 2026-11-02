import "@/components/_common/form.css";

import CtaSection from "@/components/_common/cta-section";
import FooterSection from "@/components/_common/footer-section";
import Header from "@/components/_common/header";
import TrustedLogosSection from "@/components/overview/trusted-logos-section";
import ContactSection from "@/components/partners/contact-section";
import type { Metadata } from "next";
import { getTryPage, getTryPageSeo } from "@/sanity/try";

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
    <main className="max-w-full overflow-x-clip">
      <Header />
      <ContactSection content={page?.contact ?? undefined} />
      <TrustedLogosSection content={page?.trustedLogos ?? undefined} />
      <div className="px-global">
        <div className="max-w-global mx-auto h-px bg-[#E5E7EB]"></div>
      </div>
      <CtaSection />
      <FooterSection />
    </main>
  );
}
