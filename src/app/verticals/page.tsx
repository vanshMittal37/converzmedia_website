import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { VerticalsFilterGrid } from "@/components/verticals-filter-grid";
import { CTABand, FAQAccordion, Reveal, Section, SectionHeading } from "@/components/sections";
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
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/verticals" },
        ]}
      />

      <Section variant="white">
        <VerticalsFilterGrid
          verticals={verticals}
          exploreLabel={site.ui.exploreVerticalLabel}
        />
      </Section>

      <Section variant="slate">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <FAQAccordion items={page.faq.items} withJsonLd />
            </Reveal>
          </div>
        </div>
      </Section>

      <CTABand
        title={page.finalCta.title}
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </>
  );
}
