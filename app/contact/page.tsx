import ReskinLayout from "@/components/21x/reskin-layout";
import ReskinHero from "@/components/21x/reskin-hero";
import { RESKIN_SCENES } from "@/components/21x/reskin-scenes";
import CustomersSection from "@/components/21x/home/customers-section";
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
  const title = seo?.title || DEFAULT_METADATA.title;
  return {
    title: /21X/i.test(title) ? title : `${title} | 21X`,
    description: seo?.description || DEFAULT_METADATA.description,
  };
}

export default async function ContactPage() {
  const page = await getContactPage();

  return (
    <ReskinLayout closingCta>
      <ReskinHero
        left={RESKIN_SCENES.left}
        split={{ top: "25rem" }}
        dark="navy"
      >
        <ContactSection content={page?.contact ?? undefined} />
      </ReskinHero>
      <div className="design-21x rk-flush">
        <CustomersSection />
      </div>
    </ReskinLayout>
  );
}
