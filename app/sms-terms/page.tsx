import { ReskinFooter, ReskinHeader } from "@/components/21x/reskin-layout";
import SmsTermsContent from "@/components/sms-terms/sms-terms-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SMS Terms - Structurely",
  description:
    "Read the Structurely SMS Terms governing text messages sent by Structurely to opted-in individuals.",
};

export default function SmsTermsPage() {
  return (
    <main className="max-w-full overflow-x-clip">
      <ReskinHeader />
      <SmsTermsContent />
      <ReskinFooter />
    </main>
  );
}
