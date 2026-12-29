import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrelanderFunnel } from "@/components/go/prelander-funnel";
import { getPrelanderBySlug } from "@/lib/content";

export function generateMetadata(): Metadata {
  const prelander = getPrelanderBySlug("personal-loans");
  return {
    title: prelander?.seo.title ?? "Explore Personal Loan Options",
    description: prelander?.seo.description ?? "Explore personal loan options in minutes.",
    robots: { index: false, follow: false },
  };
}

export default function GoPersonalLoansPage() {
  const prelander = getPrelanderBySlug("personal-loans");
  if (!prelander) notFound();

  return (
    <PrelanderFunnel
      prelander={prelander}
      turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || undefined}
    />
  );
}
