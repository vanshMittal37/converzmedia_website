import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalLayout } from "@/components/legal-layout";
import { getLegalDocument, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Privacy Policy",
    description:
      "ConverzMedia Privacy Policy covering US lead-generation forms, TCPA consent, GA4/Meta Pixel, CCPA/CPRA rights, and Do Not Sell or Share requests.",
    path: "/privacy-policy",
  });
}

export default function PrivacyPolicyPage() {
  const site = getSiteContent();
  const doc = getLegalDocument("privacy-policy");
  if (!doc) notFound();

  return (
    <LegalLayout
      title={doc.title}
      path="/privacy-policy"
      markdown={doc.content}
      homeLabel={site.ui.breadcrumbHome}
    />
  );
}
