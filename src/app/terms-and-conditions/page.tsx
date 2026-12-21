import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalLayout } from "@/components/legal-layout";
import { getLegalDocument, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Terms and Conditions",
    description:
      "ConverzMedia Terms and Conditions governing website use, campaign Insertion Orders, TCPA consent disclosures, and limitation of liability.",
    path: "/terms-and-conditions",
  });
}

export default function TermsPage() {
  const site = getSiteContent();
  const doc = getLegalDocument("terms-and-conditions");
  if (!doc) notFound();

  return (
    <LegalLayout
      title={doc.title}
      path="/terms-and-conditions"
      markdown={doc.content}
      homeLabel={site.ui.breadcrumbHome}
    />
  );
}
