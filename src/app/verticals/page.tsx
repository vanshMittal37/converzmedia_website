import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageTheme } from "@/components/page-theme";
import { VerticalsFilterGrid } from "@/components/verticals-filter-grid";
import { MagneticButton, RevealText } from "@/components/motion/index";
import { FAQAccordion, Section, SectionHeading } from "@/components/sections";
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
      {/* 1. HOME-STYLE LIGHT HERO (white + soft blue-50/100 corner curves) */}
      <section className="relative overflow-hidden bg-white pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pt-16">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 560"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="vert-wave-tr" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCE9FF" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#EEF4FF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="vert-wave-bl" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#DCE9FF" stopOpacity="0.72" />
              <stop offset="60%" stopColor="#EEF4FF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M940 -20C1080 80 1220 120 1460 100V480C1320 360 1180 240 940 -20Z"
            fill="url(#vert-wave-tr)"
          />
          <path
            d="M-20 280C120 360 240 460 400 580H-20V280Z"
            fill="url(#vert-wave-bl)"
          />
        </svg>

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: page.hero.eyebrow, path: "/verticals" },
              ]}
            />
          </div>

          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#DCE9FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
              <span className="h-2 w-2 rounded-full bg-[#0B63F6]" aria-hidden="true" />
              {page.hero.eyebrow}
            </span>

            <RevealText
              as="h1"
              text={page.hero.title}
              highlightPhrase="One disciplined"
              className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A1F44] sm:text-5xl lg:text-[3.5rem]"
              highlightClassName="text-[#0B63F6]"
            />

            <p className="mt-5 max-w-2xl text-base leading-7 text-[#475569] sm:text-[1.0625rem] sm:leading-8">
              {page.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton href="/advertisers#inquiry" variant="theme">
                Get Quality Leads
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#0A1F44] bg-white px-7 text-sm font-bold text-[#0A1F44] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A1F44] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63F6] focus-visible:ring-offset-2 sm:text-base"
              >
                Talk to Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERTICALS GRID */}
      <Section variant="tinted">
        <VerticalsFilterGrid
          verticals={verticals}
          exploreLabel={site.ui.exploreVerticalLabel}
        />
      </Section>

      {/* 3. FAQ */}
      <Section variant="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={page.faq.items} withJsonLd />
          </div>
        </div>
      </Section>

      {/* 4. SINGLE NAVY-950 CTA BAND */}
      <section className="relative overflow-hidden bg-[#071633] py-20 text-center text-white sm:py-24">
        <div
          aria-hidden="true"
          className="footer-grid-moving pointer-events-none absolute inset-0 opacity-40"
        />
        <div className="relative mx-auto max-w-2xl px-4">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {page.finalCta.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-200 sm:text-lg">
            {page.finalCta.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href={page.finalCta.primaryButton.href} variant="theme">
              {page.finalCta.primaryButton.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            {page.finalCta.secondaryButton && (
              <MagneticButton href={page.finalCta.secondaryButton.href} variant="outline-light">
                {page.finalCta.secondaryButton.label}
              </MagneticButton>
            )}
          </div>
        </div>
      </section>
    </PageTheme>
  );
}
