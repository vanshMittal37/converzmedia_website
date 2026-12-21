import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalLayout } from "@/components/legal-layout";
import { getLegalDocument, getLegalDocumentSlugs, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getLegalDocumentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDocument(slug);
  if (!doc) return {};

  return buildPageMetadata({
    title: doc.title,
    description: `${doc.title} for ConverzMedia.`,
    path: `/${doc.slug}`,
  });
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const site = getSiteContent();
  const doc = getLegalDocument(slug);
  if (!doc) notFound();

  return (
    <LegalLayout
      title={doc.title}
      path={`/${doc.slug}`}
      markdown={doc.content}
      homeLabel={site.ui.breadcrumbHome}
    />
  );
}
