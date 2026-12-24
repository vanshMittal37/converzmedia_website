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
    ...page.trafficSources.items.map((t) => t.title),
    ...verticals.map((v) => v.name),
  ];

  return (
    <PageTheme theme={page.theme ?? "home"}>
      {/* 1. CLEAN WHITE HERO MATCHING CLIENT DESIGN REFERENCE */}
      <section className="relative overflow-hidden bg-white pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
        {/* Soft flowing pale-teal abstract wave curves behind right side */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M840 -40C980 60 1060 180 1200 180C1320 180 1400 120 1480 40V760H760C830 620 960 520 1120 480C1280 440 1380 340 1480 240"
            fill="#ECFEFF"
            fillOpacity="0.85"
          />
          <path
            d="M1140 -20C1220 90 1310 150 1460 160V760H960C1060 660 1200 580 1340 500C1400 465 1440 420 1480 370"
            fill="#CCFBF1"
            fillOpacity="0.45"
          />
        </svg>

        <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Pill, H1, Subtext, 2 Buttons */}
            <div className="lg:col-span-6">
              <span className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-bold text-[#0B1F3A] shadow-[0_2px_10px_-4px_rgba(6,20,46,0.1)] sm:text-sm">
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
                className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B1F3A] sm:text-5xl lg:text-[3.5rem]"
                highlightClassName="text-[#0A7E82]"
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
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-[#0B1F3A] bg-white px-7 text-sm font-bold text-[#0B1F3A] transition-colors duration-200 hover:border-[#0A7E82] hover:bg-[#ECFEFF] hover:text-[#0A7E82] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A9] focus-visible:ring-offset-2 sm:text-base"
                >
                  {page.hero.secondaryButton.label}
                </Link>
              </div>
            </div>

            {/* Right Column: Bright Team Photo w/ Soft Teal Offset Frame + Overlapping White 3-Column Trust Card */}
            <div className="relative lg:col-span-6">
              {/* Soft pale-teal backdrop frame */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 right-6 top-5 rounded-[36px] bg-[#CCFBF1]/75 sm:-bottom-5 sm:-left-5"
              />

              <div className="relative">
                {/* Main crisp photo — zero dark overlay */}
                <div className="relative h-[320px] w-full overflow-hidden rounded-[28px] border border-white/80 bg-[#F8FAFC] shadow-[0_24px_60px_-24px_rgba(6,20,46,0.22)] sm:h-[390px] lg:h-[420px]">
                  <Image
                    src="/media/brand-team.jpg"
                    alt="Converz Media team collaborating in the office"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Overlapping white 3-column trust strip card */}
                <div className="relative z-10 mx-3 -mt-12 grid grid-cols-1 divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_20px_48px_-16px_rgba(6,20,46,0.16)] sm:mx-5 sm:-mt-14 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:p-5">
                  <div className="flex items-center gap-3 py-2.5 sm:px-3 sm:py-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0A7E82]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold leading-tight text-[#0B1F3A]">
                        Lead Validated
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[#64748B]">
                        Dedupe &amp; geo-matched
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 py-2.5 sm:px-4 sm:py-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0A7E82]">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold leading-tight text-[#0B1F3A]">
                        Consent Captured
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[#64748B]">
                        Clear &amp; compliant
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 py-2.5 sm:px-4 sm:py-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0A7E82]">
                      <Zap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold leading-tight text-[#0B1F3A]">
                        CRM Delivery
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[#64748B]">
                        Real-time &amp; reliable
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST PILLS (E8 + slow mobile marquee + self-drawing tick) */}
      <TrustPillsStrip items={page.trustStrip.items.map((t) => ({ label: t.label }))} />

      {/* 2b. KEYWORD MARQUEE */}
      <Marquee items={marqueeKeywords} />

      {/* 3. CPL vs CPI: E4 for CPL (large), E2 for CPI; H5; custom micro-icons */}
      <Section id="cpl-vs-cpi" variant="white" className="relative scroll-mt-24">
        <GradientBlobs className="opacity-40" />
        <div className="relative">
          <SectionHeading
            eyebrow={page.services.eyebrow}
            title={page.services.title}
            subtext={page.services.subtitle}
            align="center"
          />

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
            {/* Large CPL Image Card: E4 + H5 */}
            <TileEntrance variant="E4" className="lg:col-span-8">
              <TileHoverCard
                hover="H5"
                accentColor="#0EA5A9"
                className="h-full rounded-3xl shadow-[0_24px_60px_-22px_rgba(14,165,169,0.32)]"
              >
                <div className="relative h-full overflow-hidden rounded-3xl border border-[#CCFBF1] bg-[#0B1F3A]">
                  <Image
                    src="/media/brand-meeting.jpg"
                    alt="US CPL Lead Generation platform"
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="tile-h5-img object-cover opacity-45 transition-transform duration-700"
                  />
                  <div
                    className="tile-h5-overlay absolute inset-0 transition-all duration-500"
                    style={{
                      background:
                        "linear-gradient(125deg, rgba(6,20,46,0.92) 0%, rgba(14,165,169,0.78) 60%, rgba(27,58,99,0.62) 100%)",
                    }}
                  />
                  <div className="relative z-10 p-8 sm:p-10">
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <Badge className="border-0 bg-[#0A7E82] text-[#0B1F3A]">
                        {page.services.primary.badge}
                      </Badge>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/12 text-[#38BDF8] backdrop-blur-md">
                        <CplFormIcon className="h-7 w-7" />
                      </span>
                    </div>
                    <h3 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
                      {page.services.primary.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-slate-100">
                      {page.services.primary.description}
                    </p>
                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      {page.services.primary.highlights.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md"
                        >
                          <p className="flex items-center gap-2 font-heading text-sm font-bold text-white">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-slate-200">{item.description}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8">
                      <MagneticButton href={page.services.primary.cta.href} variant="amber">
                        {page.services.primary.cta.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </TileHoverCard>
            </TileEntrance>

            {/* Smaller CPI Card: E2 + H5 */}
            <TileEntrance variant="E2" index={1} className="lg:col-span-4">
              <TileHoverCard
                hover="H5"
                accentColor="#06B6D4"
                className="flex h-full flex-col rounded-3xl shadow-[0_18px_40px_-18px_rgba(6,182,212,0.3)]"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#A5F3FC] bg-white">
                  <div className="relative h-44 w-full overflow-hidden">
                    <Image
                      src="/media/brand-dashboard.jpg"
                      alt="Mobile app install CPI secondary service"
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="tile-h5-img object-cover transition-transform duration-700"
                    />
                    <div
                      className="tile-h5-overlay absolute inset-0 transition-all duration-500"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(6,182,212,0.72) 0%, rgba(6,20,46,0.62) 100%)",
                      }}
                    />
                    <Badge variant="cyan" className="absolute left-5 top-5 border-white/30 bg-white/95 text-[#0E7490]">
                      {page.services.secondary.badge}
                    </Badge>
                    <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-white backdrop-blur-md">
                      <CpiPhoneIcon className="h-7 w-7" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-heading text-2xl font-extrabold text-[#0B1F3A]">
                      {page.services.secondary.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {page.services.secondary.description}
                    </p>
                    <ul className="mt-5 flex-1 space-y-2.5">
                      {page.services.secondary.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-[#334155]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Link
                        href={page.services.secondary.cta.href}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#06B6D4] px-5 py-3 text-sm font-bold text-[#0E7490] transition-colors hover:bg-[#ECFEFF]"
                      >
                        {page.services.secondary.cta.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </TileHoverCard>
            </TileEntrance>
          </div>
        </div>
      </Section>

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
              "linear-gradient(135deg, rgba(14,165,169,0.84) 0%, rgba(6,20,46,0.82) 100%)",
              "linear-gradient(135deg, rgba(27,58,99,0.84) 0%, rgba(6,20,46,0.82) 100%)",
              "linear-gradient(135deg, rgba(6,182,212,0.82) 0%, rgba(6,20,46,0.84) 100%)",
              "linear-gradient(135deg, rgba(6,20,46,0.88) 0%, rgba(14,165,169,0.78) 100%)",
            ];
            const entrances: EntranceVariant[] = ["E1", "E2", "E3", "E4"];
            const hovers: HoverVariant[] = ["H5", "H1", "H8", "H2"];
            const accents = ["#0EA5A9", "#1B3A63", "#06B6D4", "#38BDF8"];
            const entrance = entrances[idx] ?? "E1";
            const hover = hovers[idx] ?? "H4";
            const accent = accents[idx] ?? "#0EA5A9";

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
                    <TileHoverCard hover="H3" accentColor="#0EA5A9" className="h-full rounded-3xl shadow-md">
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
                              "linear-gradient(180deg, rgba(6,20,46,0.55) 0%, rgba(6,20,46,0.88) 70%, rgba(6,20,46,0.95) 100%)",
                          }}
                        />
                        <div className="relative z-10 flex items-center justify-between">
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-[#67E8F9] backdrop-blur-sm">
                            <VerticalMicroIcon slug={v.slug} />
                          </span>
                          <span className="rounded-full bg-[#0EA5A9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#06142E]">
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
                          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#67E8F9] transition-transform group-hover:translate-x-1">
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
                      className="group flex items-center gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0EA5A9]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0A7E82]">
                        <VerticalMicroIcon slug={v.slug} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-heading text-sm font-bold text-[#0B1F3A] group-hover:text-[#0A7E82]">
                          {v.name}
                        </p>
                        <p className="text-xs text-[#64748B]">{v.model}</p>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#0A7E82] transition-transform group-hover:translate-x-0.5"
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

      {/* 7. LEAD QUALITY: Checklist draws ✓ on scroll + ValidationScanner moving light bar */}
      <section className="relative overflow-hidden bg-[#0B1F3A] py-20 text-white">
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
                  <TileHoverCard hover="H4" accentColor="#0EA5A9" className="rounded-2xl">
                    <div className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                      <div className="theme-icon-chip flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                        <ReportingMicroIcon index={idx} />
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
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
                        "linear-gradient(180deg, rgba(6,20,46,0.28) 0%, rgba(6,20,46,0.92) 85%)",
                    }}
                  />
                  <div className="relative z-10">
                    <Badge className="mb-3 border-0 bg-[#0A7E82] text-[#0B1F3A]">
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
                        "linear-gradient(180deg, rgba(27,58,99,0.28) 0%, rgba(6,20,46,0.92) 85%)",
                    }}
                  />
                  <div className="relative z-10">
                    <Badge className="mb-3 border-white/30 bg-white/90 text-[#0A7E82]">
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
              "linear-gradient(125deg, rgba(6,20,46,0.92) 0%, rgba(14,165,169,0.82) 50%, rgba(27,58,99,0.78) 100%)",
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
