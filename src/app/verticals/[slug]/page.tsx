import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck, Users, Zap } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageTheme } from "@/components/page-theme";
import { VerticalLeadFlow } from "@/components/verticals/vertical-lead-flow";
import { MagneticButton, RevealText } from "@/components/motion/index";
import { TileEntrance } from "@/components/motion/tiles";
import { FAQAccordion, SectionHeading } from "@/components/sections";
import { getAllVerticals, getSiteContent, getVerticalBySlug } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";

const VERTICAL_HERO_FALLBACKS: Record<string, string> = {
  "auto-insurance": "/media/vertical-auto-insurance.jpg",
  "home-insurance": "/media/vertical-home-insurance.jpg",
  education: "/media/vertical-education.jpg",
  loans: "/media/vertical-loans.jpg",
  "debt-relief": "/media/vertical-debt-relief.jpg",
  sweepstakes: "/media/brand-dashboard.jpg",
  gaming: "/media/vertical-gaming.jpg",
  "app-installs": "/media/vertical-app-installs.jpg",
};

export function generateStaticParams() {
  return getAllVerticals().map((vertical) => ({ slug: vertical.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vertical = getVerticalBySlug(slug);
  if (!vertical) return {};

  return buildPageMetadata({
    title: vertical.seo.title,
    description: vertical.seo.description,
    path: `/verticals/${vertical.slug}`,
    ogImage: vertical.seo.ogImage,
  });
}

export default async function VerticalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const site = getSiteContent();
  const vertical = getVerticalBySlug(slug);

  if (!vertical) {
    notFound();
  }

  const otherVerticals = getAllVerticals().filter((v) => v.slug !== vertical.slug);

  const publicImgPath = path.join(process.cwd(), "public", vertical.image.src.replace(/^\//, ""));
  const hasRealImage = fs.existsSync(publicImgPath);
  const heroBg = hasRealImage
    ? vertical.image.src
    : VERTICAL_HERO_FALLBACKS[vertical.slug] ?? "/media/hero-home.jpg";

  const tierLabel = vertical.tier === "primary" ? "Primary Vertical" : "Additional Vertical";
  const heroTitle = `${vertical.name} Leads`;
  const leadTypeLabel = vertical.leadTypes[0] ?? `${vertical.model} Demand`;
  const VerticalIcon = getIcon(vertical.icon);

  return (
    <PageTheme theme="verticals">
      {/* 1. HOME-STYLE LIGHT HERO */}
      <section className="relative overflow-hidden bg-white pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pt-16">
        {/* Soft curved light-blue corner shapes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 700"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="vd-wave-tr" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCE9FF" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#EEF4FF" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="vd-wave-bl" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#DCE9FF" stopOpacity="0.7" />
              <stop offset="60%" stopColor="#EEF4FF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M920 -20C1060 80 1200 120 1460 100V520C1320 400 1180 260 920 -20Z"
            fill="url(#vd-wave-tr)"
          />
          <path
            d="M-20 380C120 460 240 580 420 720H-20V380Z"
            fill="url(#vd-wave-bl)"
          />
        </svg>

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: site.ui.backToVerticals, path: "/verticals" },
                { name: vertical.name, path: `/verticals/${vertical.slug}` },
              ]}
            />
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left column */}
            <div className="lg:col-span-6">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#DCE9FF] px-4 py-1.5 text-xs font-bold text-[#0A1F44]">
                <VerticalIcon className="h-3.5 w-3.5 text-[#0B63F6]" aria-hidden="true" />
                {tierLabel}
              </span>

              <RevealText
                as="h1"
                text={heroTitle}
                highlightPhrase={vertical.name}
                className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A1F44] sm:text-5xl lg:text-[3.5rem]"
                highlightClassName="text-[#0B63F6]"
              />

              <p className="mt-5 max-w-xl text-base leading-7 text-[#475569] sm:text-[1.0625rem] sm:leading-8">
                {vertical.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  href={`/advertisers?vertical=${vertical.slug}#inquiry`}
                  variant="theme"
                >
                  Get {vertical.shortName} Leads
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

            {/* Right column: 24px rounded vertical image + floating 3-point card */}
            <TileEntrance variant="E2" index={1} className="relative lg:col-span-6">
              <div className="relative">
                <div className="relative h-[280px] w-full overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-[#EEF4FF] shadow-[0_24px_60px_-24px_rgba(7,22,51,0.22)] sm:h-[360px] lg:h-[390px]">
                  <Image
                    src={heroBg}
                    alt={vertical.image.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Overlapping floating white card with 3 short points */}
                <div className="hero-card-float relative z-10 mx-3 -mt-10 grid grid-cols-1 divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_20px_48px_-16px_rgba(7,22,51,0.16)] sm:mx-5 sm:-mt-14 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:p-5">
                  <div className="flex items-center gap-3 py-2.5 sm:px-3 sm:py-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                      <VerticalIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-xs font-bold uppercase tracking-wide text-[#64748B]">
                        Lead Type
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs font-bold leading-snug text-[#0A1F44]">
                        {leadTypeLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 py-2.5 sm:px-4 sm:py-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-xs font-bold uppercase tracking-wide text-[#64748B]">
                        Validation
                      </p>
                      <p className="mt-0.5 text-xs font-bold leading-snug text-[#0A1F44]">
                        Dedupe &amp; Geo-Checked
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 py-2.5 sm:px-4 sm:py-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                      <Zap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-xs font-bold uppercase tracking-wide text-[#64748B]">
                        Delivery
                      </p>
                      <p className="mt-0.5 text-xs font-bold leading-snug text-[#0A1F44]">
                        Real-Time {vertical.model} API
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TileEntrance>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW (blue-50 band) */}
      <section className="border-y border-[#E2E8F0] bg-[#EEF4FF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="mb-3 inline-flex rounded-full bg-[#DCE9FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
                Overview
              </span>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#0A1F44]">
                {vertical.overview.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {vertical.overview.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="text-base leading-7 text-[#475569]">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-md">
                <Image
                  src={heroBg}
                  alt={vertical.image.alt}
                  width={640}
                  height={440}
                  className="h-72 w-full object-cover sm:h-80"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071633]/70 via-transparent to-transparent"
                />
                <p className="absolute bottom-4 left-5 right-5 font-heading text-sm font-bold text-white">
                  {vertical.name} • {vertical.model}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LEAD TYPES & DATA FIELDS (white band) */}
      <section id="lead-types" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What Leads We Deliver"
            title={`Lead types & qualification fields for ${vertical.shortName}.`}
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DCE9FF] hover:shadow-[0_16px_32px_-16px_rgba(11,99,246,0.18)]">
              <h3 className="font-heading text-lg font-bold text-[#0A1F44]">Lead Types</h3>
              <ul className="mt-4 space-y-2.5">
                {vertical.leadTypes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#475569]">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0B63F6]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DCE9FF] hover:shadow-[0_16px_32px_-16px_rgba(11,99,246,0.18)]">
              <h3 className="font-heading text-lg font-bold text-[#0A1F44]">
                Data Fields Captured
              </h3>
              <ul className="mt-4 space-y-2.5">
                {vertical.qualificationFields.map((field) => (
                  <li key={field} className="flex items-start gap-2.5 text-sm leading-6 text-[#475569]">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0B63F6]"
                      aria-hidden="true"
                    />
                    <span>{field}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW LEADS FLOW (blue-50 band) */}
      <section id="lead-flow" className="scroll-mt-24 border-y border-[#E2E8F0] bg-[#EEF4FF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Animated Flow"
            title={`How ${vertical.shortName} leads move to your CRM.`}
          />
          <div className="mt-8">
            <VerticalLeadFlow name={vertical.name} sources={vertical.trafficSources} />
          </div>
        </div>
      </section>

      {/* 5. VALIDATION, BUYERS & COMPLIANCE (white band) */}
      <section id="validation" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm transition-all duration-200 hover:border-[#DCE9FF] hover:shadow-[0_16px_32px_-16px_rgba(11,99,246,0.18)]">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#0A1F44]">
                  How We Validate Leads
                </h3>
              </div>
              <ul className="mt-5 space-y-2.5">
                {vertical.validationSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5 text-sm leading-6 text-[#475569]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B63F6]"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm transition-all duration-200 hover:border-[#DCE9FF] hover:shadow-[0_16px_32px_-16px_rgba(11,99,246,0.18)]">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#0A1F44]">Who It&apos;s For</h3>
              </div>
              <ul className="mt-5 space-y-2.5">
                {vertical.idealAdvertisers.map((buyer) => (
                  <li key={buyer} className="flex items-start gap-2.5 text-sm leading-6 text-[#475569]">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0B63F6]"
                      aria-hidden="true"
                    />
                    <span>{buyer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Compliance box */}
          <div
            id="compliance"
            className="mt-8 scroll-mt-24 rounded-3xl border border-[#DCE9FF] bg-[#EEF4FF] p-7 sm:p-8"
          >
            <h3 className="font-heading text-xl font-bold text-[#0A1F44]">
              Compliance Notes for {vertical.name}
            </h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {vertical.complianceNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5 text-sm leading-6 text-[#475569]">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sample Consumer Flow box (blue-50 bg + navy outline pill button) */}
          {vertical.prelanderHref && (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DCE9FF] bg-[#EEF4FF] p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-heading text-lg font-bold text-[#0A1F44]">
                  See a sample consumer flow
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  Walk through an illustrative {vertical.name.toLowerCase()} qualification flow and consent placement.
                </p>
              </div>
              <Link
                href={vertical.prelanderHref}
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-[#0A1F44] bg-white px-7 text-sm font-bold text-[#0A1F44] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A1F44] hover:text-white"
              >
                Preview flow
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 6. FAQ (blue-50 band) */}
      <section id="faq" className="scroll-mt-24 border-y border-[#E2E8F0] bg-[#EEF4FF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="FAQ" title={`${vertical.shortName} questions`} />
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={vertical.faq} withJsonLd />
            </div>
          </div>
        </div>
      </section>

      {/* 7. RELATED VERTICALS (white band, white cards, blue icons, blue hover border) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="More Verticals" title="Explore Related US Verticals" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {otherVerticals.map((other) => {
              const OtherIcon = getIcon(other.icon);
              return (
                <Link
                  key={other.slug}
                  href={`/verticals/${other.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#0B63F6] hover:shadow-[0_18px_36px_-16px_rgba(11,99,246,0.2)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                      <OtherIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#DCE9FF] px-2.5 py-0.5 text-[11px] font-bold text-[#0A1F44]">
                      {other.model}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-[#0A1F44] transition-colors group-hover:text-[#0B63F6]">
                    {other.name}
                  </h3>
                  <p className="mt-1 flex-1 text-xs leading-5 text-[#475569]">
                    {other.cardSummary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0B63F6] group-hover:underline">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. SINGLE NAVY-950 CTA BAND */}
      <section className="relative overflow-hidden bg-[#071633] py-20 text-center text-white sm:py-24">
        <div
          aria-hidden="true"
          className="footer-grid-moving pointer-events-none absolute inset-0 opacity-40"
        />
        <div className="relative mx-auto max-w-2xl px-4">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Get {vertical.name} Leads
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-200 sm:text-lg">
            Share your target US states, qualifying filters, and daily caps—our team responds with a structured plan.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href={`/advertisers?vertical=${vertical.slug}#inquiry`}
              variant="theme"
            >
              Get {vertical.shortName} Leads
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="/publishers" variant="outline-light">
              Become a Publisher
            </MagneticButton>
          </div>
        </div>
      </section>
    </PageTheme>
  );
}
