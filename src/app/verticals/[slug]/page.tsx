import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageTheme } from "@/components/page-theme";
import { VerticalHeroIcon } from "@/components/verticals/vertical-hero-icon";
import { VerticalLeadFlow } from "@/components/verticals/vertical-lead-flow";
import {
  GradientBlobs,
  HorizontalScroll,
  MagneticButton,
  ParallaxImage,
  RevealText,
  TiltCard,
} from "@/components/motion/index";
import { FAQAccordion, SectionHeading } from "@/components/sections";
import { getAllVerticals, getSiteContent, getVerticalBySlug } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";
import { hexToRgba } from "@/lib/utils";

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

const SIDE_NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "lead-types", label: "Leads We Deliver" },
  { id: "lead-flow", label: "How Leads Flow" },
  { id: "validation", label: "Validation & Buyers" },
  { id: "compliance", label: "Compliance" },
  { id: "faq", label: "FAQ" },
];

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

  return (
    <PageTheme verticalColor={vertical.color}>
      {/* 1. FULL-BLEED VERTICAL COLOR-OVERLAY HERO + ANIMATING ICON */}
      <section className="relative overflow-hidden bg-[#0B1F3A] pb-20 pt-14 sm:pb-24 sm:pt-20">
        <ParallaxImage
          src={heroBg}
          alt={vertical.image.alt}
          priority
          className="absolute inset-0"
          imageClassName="opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(125deg, rgba(6,20,46,0.92) 0%, ${hexToRgba(vertical.color, 0.82)} 60%, rgba(6,20,46,0.88) 100%)`,
          }}
        />
        <GradientBlobs />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 [&_a]:text-slate-200 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-300">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: site.ui.backToVerticals, path: "/verticals" },
                { name: vertical.name, path: `/verticals/${vertical.slug}` },
              ]}
            />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <span
                  className="h-2.5 w-2.5 rounded-full bg-white"
                  aria-hidden="true"
                />
                {vertical.hero.eyebrow}
              </span>

              <RevealText
                as="h1"
                text={vertical.hero.title}
                className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
              />

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
                {vertical.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton href={vertical.hero.primaryButton.href} variant="amber">
                  {vertical.hero.primaryButton.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton href={vertical.hero.secondaryButton.href} variant="outline-light">
                  {vertical.hero.secondaryButton.label}
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-4">
              <VerticalHeroIcon
                icon={vertical.icon}
                color={vertical.color}
                model={vertical.model}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY SIDE NAVIGATION + STRUCTURED CONTENT */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sticky Left Side Nav */}
            <aside className="hidden lg:col-span-3 lg:block">
              <nav
                aria-label="Vertical sections"
                className="sticky top-28 rounded-2xl border p-5"
                style={{
                  backgroundColor: hexToRgba(vertical.color, 0.05),
                  borderColor: hexToRgba(vertical.color, 0.2),
                }}
              >
                <p
                  className="mb-3 font-heading text-xs font-extrabold uppercase tracking-wider"
                  style={{ color: vertical.color }}
                >
                  {vertical.shortName} Guide
                </p>
                <ul className="space-y-1.5 text-sm">
                  {SIDE_NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-lg px-3 py-2 font-medium text-[#334155] transition-colors hover:bg-white hover:text-[#0B1F3A]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Right Main Content */}
            <div className="space-y-16 lg:col-span-9">
              {/* Overview: Image + Text Split */}
              <div id="overview" className="scroll-mt-28 grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-6">
                  <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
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
                <div className="md:col-span-6">
                  <div
                    className="relative overflow-hidden rounded-3xl border shadow-xl"
                    style={{ borderColor: hexToRgba(vertical.color, 0.3) }}
                  >
                    <Image
                      src={heroBg}
                      alt={vertical.image.alt}
                      width={640}
                      height={440}
                      className="h-72 w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(180deg, ${hexToRgba(vertical.color, 0.14)} 0%, rgba(6,20,46,0.75) 100%)`,
                      }}
                    />
                    <p className="absolute bottom-4 left-5 right-5 font-heading text-sm font-bold text-white">
                      {vertical.name} • {vertical.model}
                    </p>
                  </div>
                </div>
              </div>

              {/* Leads We Deliver */}
              <div id="lead-types" className="scroll-mt-28">
                <SectionHeading
                  eyebrow="What Leads We Deliver"
                  title={`Lead types & qualification fields for ${vertical.shortName}.`}
                />
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <TiltCard className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">Lead Types</h3>
                    <ul className="mt-4 space-y-2.5">
                      {vertical.leadTypes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#334155]">
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0"
                            style={{ color: vertical.color }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </TiltCard>

                  <TiltCard
                    className="rounded-2xl border p-7"
                    glowColor={hexToRgba(vertical.color, 0.25)}
                  >
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">
                      Data Fields Captured
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {vertical.qualificationFields.map((field) => (
                        <li key={field} className="flex items-start gap-2.5 text-sm leading-6 text-[#334155]">
                          <span
                            className="mt-2 h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: vertical.color }}
                            aria-hidden="true"
                          />
                          <span>{field}</span>
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                </div>
              </div>

              {/* Animated How Leads Flow Diagram */}
              <div id="lead-flow" className="scroll-mt-28">
                <SectionHeading
                  eyebrow="Animated Flow"
                  title={`How ${vertical.shortName} leads move to your CRM.`}
                />
                <div className="mt-6">
                  <VerticalLeadFlow
                    name={vertical.name}
                    color={vertical.color}
                    sources={vertical.trafficSources}
                  />
                </div>
              </div>

              {/* Validation & Who It's For */}
              <div id="validation" className="scroll-mt-28 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5" style={{ color: vertical.color }} aria-hidden="true" />
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">
                      How We Validate Leads
                    </h3>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {vertical.validationSteps.map((step) => (
                      <li key={step} className="flex items-start gap-2.5 text-sm leading-6 text-[#334155]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: vertical.color }}
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5" style={{ color: vertical.color }} aria-hidden="true" />
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">Who It&apos;s For</h3>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {vertical.idealAdvertisers.map((buyer) => (
                      <li key={buyer} className="flex items-start gap-2.5 text-sm leading-6 text-[#334155]">
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: vertical.color }}
                          aria-hidden="true"
                        />
                        <span>{buyer}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Compliance Banner */}
              <div
                id="compliance"
                className="scroll-mt-28 rounded-3xl border p-7 sm:p-8"
                style={{
                  backgroundColor: hexToRgba(vertical.color, 0.07),
                  borderColor: hexToRgba(vertical.color, 0.28),
                }}
              >
                <h3 className="font-heading text-xl font-bold text-[#0B1F3A]">
                  Compliance Notes for {vertical.name}
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                  {vertical.complianceNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2 text-sm leading-6 text-[#334155]">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: vertical.color }}
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sample Consumer Flow (only on verticals with a pre-lander) */}
              {vertical.prelanderHref && (
                <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">
                      See a sample consumer flow
                    </h3>
                    <p className="mt-1 text-sm text-[#475569]">
                      Walk through an illustrative {vertical.name.toLowerCase()} qualification flow and consent placement.
                    </p>
                  </div>
                  <Link
                    href={vertical.prelanderHref}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#0B1F3A] bg-white px-5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0EA5A9] hover:bg-[#ECFEFF] hover:text-[#0A7E82]"
                  >
                    Preview flow
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )}

              {/* FAQ */}
              <div id="faq" className="scroll-mt-28">
                <SectionHeading eyebrow="FAQ" title={`${vertical.shortName} questions`} className="mb-6" />
                <FAQAccordion items={vertical.faq} withJsonLd />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RELATED VERTICALS: HorizontalScroll */}
      <section className="overflow-hidden border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto mb-10 max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="More Verticals" title="Explore Related US Verticals" />
        </div>
        <HorizontalScroll className="px-4 sm:px-6 lg:px-8">
          {otherVerticals.map((other) => {
            const OtherIcon = getIcon(other.icon);
            const img = VERTICAL_HERO_FALLBACKS[other.slug] ?? "/media/brand-home-hero.jpg";
            return (
              <Link
                key={other.slug}
                href={`/verticals/${other.slug}`}
                className="group relative flex h-[340px] w-[260px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl p-6 shadow-lg transition-transform duration-300 hover:-translate-y-1.5 sm:w-[290px]"
              >
                <Image
                  src={img}
                  alt={other.name}
                  fill
                  sizes="300px"
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, ${hexToRgba(other.color, 0.35)} 0%, ${hexToRgba(other.color, 0.85)} 65%, rgba(6,20,46,0.95) 100%)`,
                  }}
                />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white backdrop-blur-md">
                    <OtherIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#0B1F3A]">
                    {other.model}
                  </span>
                </div>
                <div className="relative z-10">
                  <h3 className="font-heading text-xl font-extrabold text-white">{other.name}</h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-white">
                    Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </HorizontalScroll>
      </section>

      {/* 4. VERTICAL-THEMED PARALLAX CTA BAND */}
      <section className="relative overflow-hidden py-24 text-center text-white">
        <ParallaxImage
          src={heroBg}
          alt={`Get ${vertical.name} leads`}
          className="absolute inset-0"
          imageClassName="opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(125deg, rgba(6,20,46,0.94) 0%, ${hexToRgba(vertical.color, 0.85)} 100%)`,
          }}
        />
        <div className="relative mx-auto max-w-2xl px-4">
          <RevealText
            as="h2"
            text={`Get ${vertical.name} Leads`}
            className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          />
          <p className="mt-4 text-base leading-7 text-slate-100 sm:text-lg">
            Share your target US states, qualifying filters, and daily caps—our team responds with a structured plan.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href={`/advertisers?vertical=${vertical.slug}#inquiry`}
              variant="amber"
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
