import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrelanderFunnel } from "@/components/go/prelander-funnel";
import { getPrelanderBySlug } from "@/lib/content";

export function generateMetadata(): Metadata {
  const prelander = getPrelanderBySlug("auto-insurance");
  return {
    title: prelander?.seo.title ?? "Compare Auto Insurance Quotes",
    description: prelander?.seo.description ?? "Compare auto insurance options in minutes.",
    robots: { index: false, follow: false },
  };
}

export default function GoAutoInsurancePage() {
  const prelander = getPrelanderBySlug("auto-insurance");
  if (!prelander) notFound();

  return (
    <PrelanderFunnel
      prelander={prelander}
      turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || undefined}
    />
  );
}
