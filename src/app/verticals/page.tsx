import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageTheme } from "@/components/page-theme";
import { VerticalsFilterGrid } from "@/components/verticals-filter-grid";
import {
  FloatingGlassCard,
  GradientBlobs,
  ParallaxImage,
  RevealText,
} from "@/components/motion/index";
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
    <PageTheme theme={page.theme ?? "verticals"}>
      {/* Full-Bleed Hero */}
      <section className="relative overflow-hidden bg-[#0B1B3F] pb-20 pt-14 sm:pb-24 sm:pt-20">
        <ParallaxImage
          src="/media/brand-home-hero.jpg"
          alt="Converz Media office representing eight US performance marketing verticals"
          priority
          className="absolute inset-0"
          imageClassName="opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.94) 0%, rgba(37,99,235,0.78) 52%, rgba(6,182,212,0.68) 100%)",
          }}
        />
        <GradientBlobs />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 [&_a]:text-slate-200 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-300">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: page.hero.eyebrow, path: "/verticals" },
              ]}
            />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                {page.hero.eyebrow}
              </span>
              <RevealText
                as="h1"
                text={page.hero.title}
                highlightPhrase="One disciplined"
                className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.08]"
                highlightClassName="bg-gradient-to-r from-[#38BDF8] via-[#FFFFFF] to-[#67E8F9] bg-clip-text text-transparent"
              />
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg">
                {page.hero.subtitle}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <FloatingGlassCard
                label="6 Primary CPL Verticals"
                sublabel="Auto, Home, Edu, Loans, Debt, Sweeps"
                icon="check"
                delay={0}
              />
              <FloatingGlassCard
                label="Gaming & Mobile Apps (CPI)"
                sublabel="Secondary acquisition channels"
                icon="zap"
                delay={0.9}
                className="sm:ml-6"
              />
            </div>
          </div>
        </div>
      </section>

      <Section variant="white">
        <VerticalsFilterGrid
          verticals={verticals}
          exploreLabel={site.ui.exploreVerticalLabel}
        />
      </Section>

      <Section variant="slate">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={page.faq.items} withJsonLd />
          </div>
        </div>
      </Section>

      <CTABand
        title={page.finalCta.title}
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </PageTheme>
  );
}
