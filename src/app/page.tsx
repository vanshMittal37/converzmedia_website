import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Users, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageTheme } from "@/components/page-theme";
import {
  GradientBlobs,
  MagneticButton,
  Marquee,
  ParallaxImage,
  RevealText,
} from "@/components/motion/index";
import {
  AnimatedChecklistDraw,
  BlueCursorRipple,
  CpiPhoneIcon,
  CplFormIcon,
  EmailFlyIcon,
  MetaSocialBurstIcon,
  NetworkNodesIcon,
  PaidSocialMegaphoneIcon,
  PartnerExpandRow,
  ProcessTimeline,
  ReportingMicroIcon,
  TileEntrance,
  TileHoverCard,
  TrustPillsStrip,
  ValidationScanner,
  VerticalMicroIcon,
  type EntranceVariant,
  type HoverVariant,
} from "@/components/motion/tiles";
import { FAQAccordion, Section, SectionHeading } from "@/components/sections";
import { ValidationMockup } from "@/components/home/validation-mockup";
import { AnimatedReportingChart } from "@/components/home/animated-reporting-chart";
import { getAllVerticals, getHomePageContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { hexToRgba } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const page = getHomePageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/",
    ogImage: page.seo.ogImage,
  });
}

const TRAFFIC_IMAGES = [
  "/media/brand-home-hero.jpg",
  "/media/brand-media-buying.jpg",
  "/media/brand-dashboard.jpg",
  "/media/brand-publishers.jpg",
];

const VERTICAL_BACKDROPS: Record<string, string> = {
  "auto-insurance": "/media/vertical-auto-insurance.jpg",
  "home-insurance": "/media/vertical-home-insurance.jpg",
  education: "/media/vertical-education.jpg",
  loans: "/media/vertical-loans.jpg",
  "debt-relief": "/media/vertical-debt-relief.jpg",
  sweepstakes: "/media/brand-dashboard.jpg",
  gaming: "/media/vertical-gaming.jpg",
  "app-installs": "/media/vertical-app-installs.jpg",
};

const STORY_IMAGES = [
  "/media/brand-team.jpg",
  "/media/brand-media-buying.jpg",
  "/media/brand-dashboard.jpg",
  "/media/brand-meeting.jpg",
];

export default function HomePage() {
  const page = getHomePageContent();
  const verticals = getAllVerticals();

  const marqueeKeywords = [
    ...verticals.filter((v) => v.tier === "primary").map((v) => v.name),
    ...verticals.filter((v) => v.tier !== "primary").map((v) => v.name),
  ];

  return (
    <PageTheme theme={page.theme ?? "home"}>
      {/* 1. CLEAN WHITE HERO MATCHING CLIENT DESIGN REFERENCE */}
      <section className="relative overflow-hidden bg-white pt-10 sm:pt-14 lg:pt-16">
        {/* Soft curved light-blue shapes in top-right and bottom-left corners */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="hero-wave-tr" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCE9FF" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#EEF4FF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero-wave-bl" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#DCE9FF" stopOpacity="0.72" />
              <stop offset="60%" stopColor="#EEF4FF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Top-right sweeping curve */}
          <path
            d="M920 -20C1060 90 1200 130 1460 110V540C1320 420 1180 280 920 -20Z"
            fill="url(#hero-wave-tr)"
          />
          <path
            d="M1100 -20C1210 100 1330 200 1460 280V660C1310 530 1190 360 1020 140Z"
            fill="#EEF4FF"
            fillOpacity="0.65"
          />
          {/* Bottom-left sweeping curve */}
          <path
            d="M-20 420C120 500 240 620 420 780H-20V420Z"
            fill="url(#hero-wave-bl)"
          />
          <path
            d="M-20 560C100 620 200 690 300 780H-20V560Z"
            fill="#EEF4FF"
            fillOpacity="0.7"
          />
        </svg>

        <div className="relative mx-auto w-full max-w-[1240px] px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8 lg:pb-12">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Pill, H1, Subtext, 2 Buttons */}
            <div className="lg:col-span-6">
              <span className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#DCE9FF] bg-[#DCE9FF] px-4 py-1.5 text-xs font-bold text-[#0A1F44] shadow-[0_2px_10px_-4px_rgba(7,22,51,0.08)] sm:text-sm">
                {/* Clean inline US flag SVG */}
                <svg
                  viewBox="0 0 24 16"
                  className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px] border border-slate-200"
                  aria-hidden="true"
                >
                  <rect width="24" height="16" fill="#FFFFFF" />
                  <rect y="0" width="24" height="1.23" fill="#B22234" />
                  <rect y="2.46" width="24" height="1.23" fill="#B22234" />
                  <rect y="4.92" width="24" height="1.23" fill="#B22234" />
                  <rect y="7.38" width="24" height="1.23" fill="#B22234" />
                  <rect y="9.84" width="24" height="1.23" fill="#B22234" />
                  <rect y="12.3" width="24" height="1.23" fill="#B22234" />
                  <rect y="14.76" width="24" height="1.24" fill="#B22234" />
                  <rect width="10" height="8.6" fill="#3C3B6E" />
                </svg>
                {page.hero.eyebrow}
              </span>

              <RevealText
                as="h1"
                text={page.hero.title}
                highlightPhrase="Verified Customers"
                className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A1F44] sm:text-5xl lg:text-[3.5rem]"
                highlightClassName="text-[#0B63F6]"
              />

              <p className="mt-6 max-w-lg text-base leading-7 text-[#475569] sm:text-[1.0625rem] sm:leading-8">
                {page.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton href={page.hero.primaryButton.href} variant="theme">
                  {page.hero.primaryButton.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <Link
                  href={page.hero.secondaryButton.href}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#0A1F44] bg-white px-7 text-sm font-bold text-[#0A1F44] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A1F44] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63F6] focus-visible:ring-offset-2 sm:text-base"
                >
                  {page.hero.secondaryButton.label}
                </Link>
              </div>
            </div>

            {/* Right Column: Large 24px Rounded Branded Office Photo (slides in) + Gently Floating 3-Item Card */}
            <TileEntrance variant="E2" index={1} className="relative lg:col-span-6">
              <div className="relative">
                {/* Main crisp photo — zero dark overlay */}
                <div className="relative h-[300px] w-full overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] shadow-[0_24px_60px_-24px_rgba(7,22,51,0.22)] sm:h-[380px] lg:h-[410px]">
                  <Image
                    src="/media/brand-team.jpg"
                    alt="Converz Media team collaborating in the office"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Overlapping white 3-column floating card */}
                <div className="hero-card-float relative z-10 mx-3 -mt-10 grid grid-cols-1 divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_20px_48px_-16px_rgba(7,22,51,0.16)] sm:mx-5 sm:-mt-14 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:p-5">
                  <div className="flex items-center gap-3 py-2.5 sm:px-3 sm:py-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold leading-tight text-[#0A1F44]">
                        Lead Validated
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[#475569]">
                        Deduped &amp; geo-matched
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 py-2.5 sm:px-4 sm:py-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold leading-tight text-[#0A1F44]">
                        Consent Captured
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[#475569]">
                        Clear &amp; compliant
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 py-2.5 sm:px-4 sm:py-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                      <Zap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold leading-tight text-[#0A1F44]">
                        CRM Delivery
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[#475569]">
                        Real-time &amp; reliable
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TileEntrance>
          </div>
        </div>

        {/* 2. TRUST BAR (white rounded bar, 4 blue checks, thin dividers; 2x2 on mobile) */}
        <TrustPillsStrip items={page.trustStrip.items.map((t) => ({ label: t.label }))} />
      </section>

      {/* 2b. FULL-WIDTH NAVY-950 VERTICALS MARQUEE (primary verticals first, electric blue dots) */}
      <Marquee items={marqueeKeywords} variant="navy" />

      {/* 3. CPL vs CPI: Crisp white + soft blue-50 section (keeps only ONE dark navy band on the page) */}
      <section
        id="cpl-vs-cpi"
        className="relative scroll-mt-24 overflow-hidden border-y border-[#E2E8F0] bg-[#EEF4FF] py-20 lg:py-24"
      >
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left: Primary CPL Service */}
            <TileEntrance variant="E4" className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE9FF] bg-[#DCE9FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
                <CplFormIcon className="h-4 w-4 text-[#0B63F6]" />
                {page.services.primary.badge}
              </span>
              <h2 className="mt-5 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0A1F44] sm:text-4xl lg:text-[3rem]">
                Cost Per Lead (CPL){" "}
                <span className="block text-[#0B63F6]">Lead Generation</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-[#475569]">
                {page.services.primary.description}
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {page.services.primary.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DCE9FF] hover:shadow-[0_12px_28px_-12px_rgba(11,99,246,0.18)]"
                  >
                    <p className="flex items-center gap-2 font-heading text-sm font-bold text-[#0A1F44]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0B63F6]" aria-hidden="true" />
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#475569]">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <MagneticButton href={page.services.primary.cta.href} variant="theme">
                  {page.services.primary.cta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </TileEntrance>

            {/* Right: Tilted Layered White CPI Card + Electric Blue Backing Shape + Upward Curve */}
            <TileEntrance variant="E2" index={1} className="lg:col-span-5">
              <div className="relative mx-auto max-w-md pt-4">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-4 translate-y-3 rotate-[3deg] rounded-[28px] bg-[#DCE9FF]"
                />
                <div className="relative -rotate-[1.5deg] overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-white p-7 shadow-[0_24px_60px_-20px_rgba(7,22,51,0.18)] sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#DCE9FF] px-3 py-1 text-xs font-bold text-[#0A1F44]">
                      {page.services.secondary.badge}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                      <CpiPhoneIcon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-extrabold text-[#0A1F44]">
                    {page.services.secondary.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    {page.services.secondary.description}
                  </p>

                  {/* Clean upward curve visual (no invented stats) */}
                  <div className="relative mt-6 overflow-hidden rounded-2xl bg-[#EEF4FF] p-4">
                    <svg viewBox="0 0 320 96" className="h-24 w-full" fill="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="cpi-curve-fill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0B63F6" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#0B63F6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 80 C45 78 65 55 110 58 C155 61 180 35 225 38 C265 40 285 18 312 14 L312 96 L0 96 Z"
                        fill="url(#cpi-curve-fill)"
                      />
                      <path
                        d="M0 80 C45 78 65 55 110 58 C155 61 180 35 225 38 C265 40 285 18 312 14"
                        stroke="#0B63F6"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <circle cx="312" cy="14" r="6" fill="#FFFFFF" stroke="#0B63F6" strokeWidth="3" />
                    </svg>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold text-[#0A1F44] shadow-sm">
                      <span className="h-2 w-2 rounded-full bg-[#0B63F6]" aria-hidden="true" />
                      MMP Attribution Verified
                    </div>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={page.services.secondary.cta.href}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#0A1F44] bg-white px-7 text-sm font-bold text-[#0A1F44] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A1F44] hover:text-white"
                    >
                      {page.services.secondary.cta.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </TileEntrance>
          </div>
        </div>
      </section>

      {/* 4. TRAFFIC CHANNELS: 4 unique entrance + hover + micro-icon combos */}
      <Section variant="slate">
        <SectionHeading
          eyebrow={page.trafficSources.eyebrow}
          title={page.trafficSources.title}
          subtext={page.trafficSources.subtitle}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {page.trafficSources.items.map((item, idx) => {
            const spanClass =
              idx === 0
                ? "md:col-span-7 min-h-[280px]"
                : idx === 1
                  ? "md:col-span-5 min-h-[280px]"
                  : idx === 2
                    ? "md:col-span-5 min-h-[250px]"
                    : "md:col-span-7 min-h-[250px]";
            const overlays = [
              "rgba(7,22,51,0.54)",
              "rgba(7,22,51,0.56)",
              "rgba(7,22,51,0.52)",
              "rgba(7,22,51,0.58)",
            ];
            const entrances: EntranceVariant[] = ["E1", "E2", "E3", "E4"];
            const hovers: HoverVariant[] = ["H5", "H1", "H8", "H2"];
            const accents = ["#0B63F6", "#1E3A6E", "#0B63F6", "#60A5FA"];
            const entrance = entrances[idx] ?? "E1";
            const hover = hovers[idx] ?? "H4";
            const accent = accents[idx] ?? "#0B63F6";

            const iconNode =
              idx === 0 ? (
                <MetaSocialBurstIcon />
              ) : idx === 1 ? (
                <PaidSocialMegaphoneIcon />
              ) : idx === 2 ? (
                <EmailFlyIcon />
              ) : (
                <NetworkNodesIcon />
              );

            const tileBody = (
              <div className={`relative h-full w-full overflow-hidden rounded-3xl ${spanClass}`}>
                <Image
                  src={TRAFFIC_IMAGES[idx % TRAFFIC_IMAGES.length] ?? "/media/brand-home-hero.jpg"}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="tile-h5-img object-cover transition-transform duration-700"
                />
                <div
                  aria-hidden="true"
                  className="tile-h5-overlay absolute inset-0 transition-all duration-500"
                  style={{ background: overlays[idx % overlays.length] }}
                />
                <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-8">
                  <div className="flex h-14 w-fit items-center justify-center rounded-2xl border border-white/25 bg-white/15 px-3 text-white backdrop-blur-md">
                    {iconNode}
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-100">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );

            return (
              <TileEntrance key={item.title} variant={entrance} index={idx} stagger={0.12} className={spanClass}>
                <TileHoverCard hover={hover} accentColor={accent} className="h-full rounded-3xl shadow-lg">
                  {idx === 0 ? <BlueCursorRipple className="rounded-3xl">{tileBody}</BlueCursorRipple> : tileBody}
                </TileHoverCard>
              </TileEntrance>
            );
          })}
        </div>
      </Section>

      {/* 5. VERTICALS: Primary 4 (2x2 large image cards w/ lead types + CTA) + Additional 4 compact row */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={page.verticalsSection.eyebrow}
              title={page.verticalsSection.title}
              subtext={page.verticalsSection.subtitle}
            />
            <MagneticButton href={page.verticalsSection.cta.href} variant="theme">
              {page.verticalsSection.cta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>

          {/* Primary Verticals — 2x2 Large Image Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {verticals
              .filter((v) => v.tier === "primary")
              .map((v, idx) => {
                const img = VERTICAL_BACKDROPS[v.slug] ?? "/media/brand-home-hero.jpg";
                return (
                  <TileEntrance key={v.slug} variant="E6" index={idx} stagger={0.1}>
                    <TileHoverCard hover="H3" accentColor="#0B63F6" className="h-full rounded-3xl shadow-md">
                      <Link
                        href={`/verticals/${v.slug}`}
                        className="group relative flex min-h-[340px] h-full flex-col justify-between overflow-hidden rounded-[22px] p-7 sm:p-8"
                      >
                        <Image
                          src={img}
                          alt={v.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(7,22,51,0.55) 0%, rgba(7,22,51,0.88) 70%, rgba(7,22,51,0.95) 100%)",
                          }}
                        />
                        <div className="relative z-10 flex items-center justify-between">
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-[#60A5FA] backdrop-blur-sm">
                            <VerticalMicroIcon slug={v.slug} />
                          </span>
                          <span className="rounded-full bg-[#0B63F6] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                            Primary • {v.model}
                          </span>
                        </div>

                        <div className="relative z-10 mt-10">
                          <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                            {v.name}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-slate-200">{v.cardSummary}</p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {v.leadTypes.slice(0, 3).map((lt) => (
                              <span
                                key={lt}
                                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-slate-100 backdrop-blur-sm"
                              >
                                {lt}
                              </span>
                            ))}
                          </div>
                          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#60A5FA] transition-transform group-hover:translate-x-1">
                            Get {v.shortName} leads
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    </TileHoverCard>
                  </TileEntrance>
                );
              })}
          </div>

          {/* Additional Verticals — Compact Row */}
          <div className="mt-12">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#475569]">
              Additional verticals
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {verticals
                .filter((v) => v.tier !== "primary")
                .map((v, idx) => (
                  <TileEntrance key={v.slug} variant="E2" index={idx} stagger={0.08}>
                    <Link
                      href={`/verticals/${v.slug}`}
                      className="group flex items-center gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B63F6]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#0B63F6]">
                        <VerticalMicroIcon slug={v.slug} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-heading text-sm font-bold text-[#0A1F44] group-hover:text-[#0B63F6]">
                          {v.name}
                        </p>
                        <p className="text-xs text-[#64748B]">{v.model}</p>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#0B63F6] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </TileEntrance>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROCESS (Understand, Activate, Optimize, Scale): E13 + counter roll + draw line + micro-icons */}
      <Section variant="slate">
        <SectionHeading
          eyebrow={page.process.eyebrow}
          title={page.process.title}
          subtext={page.process.subtitle}
          className="mb-14"
        />
        <ProcessTimeline steps={page.process.steps} />
      </Section>

      {/* 7. LEAD QUALITY: The single dark navy-950 band on the page */}
      <section className="relative overflow-hidden bg-[#071633] py-20 text-white">
        <GradientBlobs className="opacity-65" />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={page.quality.eyebrow}
                title={page.quality.title}
                subtext={page.quality.subtitle}
                tone="navy"
              />
              <div className="mt-8">
                <AnimatedChecklistDraw
                  items={page.quality.checks.map((c) => ({ label: c.label, detail: c.detail }))}
                />
              </div>
              <div className="mt-8">
                <MagneticButton href={page.quality.cta.href} variant="outline-light">
                  {page.quality.cta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ValidationScanner>
                <ValidationMockup mockup={page.quality.mockup} />
              </ValidationScanner>
            </div>
          </div>
        </div>
      </section>

      {/* 8. REPORTING: E14 blur-to-sharp + H4 lift with colored shadow + micro-icons */}
      <Section variant="tinted">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <AnimatedReportingChart mockup={page.reporting.mockup} />
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={page.reporting.eyebrow}
              title={page.reporting.title}
              subtext={page.reporting.subtitle}
            />
            <div className="mt-8 space-y-4">
              {page.reporting.bullets.map((bullet, idx) => (
                <TileEntrance key={bullet.title} variant="E14" index={idx} stagger={0.12}>
                  <TileHoverCard hover="H4" accentColor="#0B63F6" className="rounded-2xl">
                    <div className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                      <div className="theme-icon-chip flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                        <ReportingMicroIcon index={idx} />
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-bold text-[#0A1F44]">
                          {bullet.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-[#475569]">
                          {bullet.description}
                        </p>
                      </div>
                    </div>
                  </TileHoverCard>
                </TileEntrance>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 9. ADVERTISERS vs PUBLISHERS: E12 opposite sides + H9 expand/shrink row */}
      <Section variant="white">
        <SectionHeading
          eyebrow={page.partners.eyebrow}
          title={page.partners.title}
          subtext={page.partners.subtitle}
          align="center"
        />

        <div className="mt-12">
          <PartnerExpandRow
            left={
              <TileEntrance variant="E12" direction="left" className="h-full">
                <div className="group relative flex min-h-[380px] h-full flex-col justify-end overflow-hidden rounded-3xl p-8 shadow-xl">
                  <Image
                    src="/media/brand-meeting.jpg"
                    alt="US CPL Advertisers"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(7,22,51,0.28) 0%, rgba(7,22,51,0.92) 85%)",
                    }}
                  />
                  <div className="relative z-10">
                    <Badge className="mb-3 border-0 bg-[#0B63F6] text-white">
                      {page.partners.advertiser.badge}
                    </Badge>
                    <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                      {page.partners.advertiser.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-200">
                      {page.partners.advertiser.description}
                    </p>
                    <div className="mt-6">
                      <MagneticButton href={page.partners.advertiser.cta.href} variant="amber">
                        {page.partners.advertiser.cta.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </TileEntrance>
            }
            right={
              <TileEntrance variant="E12" direction="right" index={1} className="h-full">
                <div className="group relative flex min-h-[380px] h-full flex-col justify-end overflow-hidden rounded-3xl p-8 shadow-xl">
                  <Image
                    src="/media/brand-publishers.jpg"
                    alt="Publishers and Affiliates"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(30,58,110,0.28) 0%, rgba(7,22,51,0.92) 85%)",
                    }}
                  />
                  <div className="relative z-10">
                    <Badge className="mb-3 border-white/30 bg-white/90 text-[#0B63F6]">
                      {page.partners.publisher.badge}
                    </Badge>
                    <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                      {page.partners.publisher.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-200">
                      {page.partners.publisher.description}
                    </p>
                    <div className="mt-6">
                      <MagneticButton href={page.partners.publisher.cta.href} variant="outline-light">
                        {page.partners.publisher.cta.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </TileEntrance>
            }
          />
        </div>
      </Section>

      {/* 10. FAQ (every answer from home.json renders) */}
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

      {/* 11. FINAL CTA BAND: Full-width image + strong gradient overlay + MagneticButton */}
      <section className="relative overflow-hidden py-24 text-center text-white">
        <ParallaxImage
          src="/media/brand-home-hero.jpg"
          alt="Start your US CPL campaign"
          className="absolute inset-0"
          imageClassName="opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(7,22,51,0.68) 0%, rgba(7,22,51,0.56) 55%, rgba(7,22,51,0.68) 100%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl px-4">
          <RevealText
            as="h2"
            text={page.finalCta.title}
            className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          />
          <p className="mt-4 text-base leading-7 text-slate-100 sm:text-lg">
            {page.finalCta.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href={page.finalCta.primaryButton.href} variant="amber">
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
