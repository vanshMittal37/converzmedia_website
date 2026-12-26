import type { Metadata } from "next";
import { DarkPageHero } from "@/components/dark-page-hero";
import { PageTheme } from "@/components/page-theme";
import { VerticalsFilterGrid } from "@/components/verticals-filter-grid";
import { CTABand, FAQAccordion, Section, SectionHeading } from "@/components/sections";
import { getAllVerticals, getSiteContent, getVerticalsIndexPageContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const page = getVerticalsIndexPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/verticals",
    ogImage: page.seo.ogImage,
  });
}

export default function VerticalsIndexPage() {
  const site = getSiteContent();
  const page = getVerticalsIndexPageContent();
  const verticals = getAllVerticals();

  return (
    <PageTheme theme="verticals">
      {/* 1. HOME-STYLE INK-950 HERO */}
      <DarkPageHero
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/verticals" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="One disciplined"
        subtitle={page.hero.subtitle}
        imageSrc="/media/home-hero.webp"
        imageAlt="Converz Media team managing eight US performance marketing verticals"
        primaryButton={{ label: "Get Quality Leads", href: "/advertisers#inquiry" }}
        secondaryButton={{ label: "Talk to Us", href: "/contact" }}
      />

      {/* 2. CREAM-50: Verticals Grid */}
      <Section variant="white">
        <VerticalsFilterGrid
          verticals={verticals}
          exploreLabel={site.ui.exploreVerticalLabel}
        />
      </Section>

      {/* 3. CREAM-100: FAQ */}
      <Section variant="slate">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={page.faq.items} withJsonLd defaultOpenFirst />
          </div>
        </div>
      </Section>

      {/* 4. DARK INK-950 CTA BAND */}
      <CTABand
        title={page.finalCta.title}
        highlight="CPL"
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </PageTheme>
  );
}
