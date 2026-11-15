import { ReskinFooter, ReskinHeader } from "@/components/21x/reskin-layout";
import PrivacyPolicyContent from "@/components/privacy-policy/privacy-policy-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Structurely",
  description:
    "Read the Structurely privacy policy to understand how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-full overflow-x-clip">
      <ReskinHeader />
      <PrivacyPolicyContent />
      <ReskinFooter />
    </main>
  );
}
