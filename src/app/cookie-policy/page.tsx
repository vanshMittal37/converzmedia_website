import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalLayout } from "@/components/legal-layout";
import { getLegalDocument, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Cookie Policy",
    description:
      "ConverzMedia Cookie Policy detailing essential cookies, GA4 analytics, Meta Pixel, consent banner controls, and US state opt-out rights.",
    path: "/cookie-policy",
  });
}

export default function CookiePolicyPage() {
  const site = getSiteContent();
  const doc = getLegalDocument("cookie-policy");
  if (!doc) notFound();

  return (
    <LegalLayout
      title={doc.title}
      path="/cookie-policy"
      markdown={doc.content}
      homeLabel={site.ui.breadcrumbHome}
    />
  );
}
