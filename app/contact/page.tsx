import CtaSection from "@/components/_common/cta-section";
import FooterSection from "@/components/_common/footer-section";
import Header from "@/components/_common/header";
import TrustedLogosSection from "@/components/overview/trusted-logos-section";
import ContactSection from "@/components/contact/contact-section";
import type { Metadata } from "next";
import { getContactPage, getContactPageSeo } from "@/sanity/contact";

const DEFAULT_METADATA = {
  title: "Contact - Structurely",
  description:
    "Contact Structurely to learn more about our AI-powered lead qualification and follow-up.",
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContactPageSeo();
  return {
    title: seo?.title || DEFAULT_METADATA.title,
    description: seo?.description || DEFAULT_METADATA.description,
  };
}

export default async function ContactPage() {
  const page = await getContactPage();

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
