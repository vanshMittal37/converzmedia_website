import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Check,
  DollarSign,
  Eye,
  Handshake,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Zap,
  Rocket,
  ClipboardList,
} from "lucide-react";
import { PageTheme } from "@/components/page-theme";
import { MagneticButton, ParallaxImage, RevealText } from "@/components/motion/index";
import {
  EmailFlyIcon,
  MetaSocialBurstIcon,
  NetworkNodesIcon,
  PaidSocialMegaphoneIcon,
  TileEntrance,
  TileHoverCard,
  type EntranceVariant,
  type HoverVariant,
} from "@/components/motion/tiles";
import { ReportingTrendCard } from "@/components/home/reporting-trend-card";
import { FAQAccordion } from "@/components/sections";
import { getAllVerticals, getHomePageContent } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";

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
  "/media/channel-social.webp",
  "/media/channel-paid.webp",
  "/media/channel-email.webp",
  "/media/channel-publisher.webp",
];

const VERTICAL_BACKDROPS: Record<string, string> = {
  "auto-insurance": "/media/vertical-auto-insurance.webp",
  "home-insurance": "/media/vertical-home-insurance.webp",
  loans: "/media/vertical-loans.webp",
  "debt-relief": "/media/vertical-debt-relief.webp",
  education: "/media/vertical-education.webp",
  sweepstakes: "/media/vertical-sweepstakes.webp",
  gaming: "/media/vertical-gaming.webp",
  "app-installs": "/media/vertical-app-installs.webp",
};

const CPL_ICONS = [Target, Zap, DollarSign, ShieldCheck];
const PROCESS_ICONS = [ClipboardList, Rocket, SlidersHorizontal, BarChart3];

export default function HomePage() {
  const page = getHomePageContent();
  const verticals = getAllVerticals();
  const primaryVerticals = verticals.filter((v) => v.tier === "primary");
  const additionalVerticals = verticals.filter((v) => v.tier !== "primary");

  return (
    <PageTheme theme="home">
      {/* 1. HERO (ink-950 background, orange glow, curved lines, slanted hero image with parallax) */}
      <section className="relative overflow-hidden bg-[#0E0E10] pb-14 pt-12 text-white sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-16">
        {/* Soft warm orange glow */}
        <div
          aria-hidden="true"
          className="orange-glow-breathe pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full blur-[120px]"
          style={{
            background: "radial-gradient(circle, #F7A23B 0%, #E8661A 45%, transparent 72%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-[340px] w-[340px] rounded-full opacity-20 blur-[110px]"
          style={{
            background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)",
          }}
        />
        {/* Thin curved orange lines on the right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 640"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        >
          <path
            d="M780 680C940 420 1120 180 1480 -40"
            stroke="#F07A1A"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <path
            d="M840 680C1010 430 1190 210 1480 30"
            stroke="#F7A23B"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M720 680C890 440 1070 150 1460 -80"
            stroke="#E8661A"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
        </svg>

        <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left column */}
            <div className="lg:col-span-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#F07A1A]" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7A23B] sm:text-xs">
                  US Performance Marketing Agency
                </p>
              </div>

              <RevealText
                as="h1"
                text={page.hero.title}
                highlightPhrase="Verified Customers"
                className="font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.6rem]"
                highlightClassName="orange-gradient-text italic pr-1.5"
              />

              <p className="mt-5 max-w-lg text-base leading-7 text-[#B9B3AC] sm:text-[1.05rem] sm:leading-8">
                {page.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton href={page.hero.primaryButton.href} variant="theme">
                  {page.hero.primaryButton.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <Link
                  href={page.hero.secondaryButton.href}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-white/75 bg-transparent px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07A1A]"
                >
                  {page.hero.secondaryButton.label}
                </Link>
              </div>

              {/* 3 mini trust items with orange icons and dividers */}
              <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#232326] pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#232326]">
                <div className="flex items-start gap-2.5 sm:pr-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F07A1A]" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-xs font-bold text-white">Compliant Traffic</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#B9B3AC]">
                      Policy-safe &amp; verified leads
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 sm:px-4">
                  <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-[#F07A1A]" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-xs font-bold text-white">Performance Driven</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#B9B3AC]">
                      Higher conversions &amp; ROI
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 sm:pl-4">
                  <Eye className="mt-0.5 h-5 w-5 shrink-0 text-[#F07A1A]" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-xs font-bold text-white">Transparent Reporting</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#B9B3AC]">
                      Real-time campaign visibility
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: Slanted/parallelogram hero image with orange glowing edge + slow parallax */}
            <TileEntrance variant="E2" index={1} className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[600px]">
                {/* Orange glowing back frame */}
                <div
                  aria-hidden="true"
                  className="hero-slant-frame orange-glow-breathe absolute -inset-1.5 bg-[linear-gradient(135deg,#F7A23B_0%,#E8661A_55%,transparent_100%)] blur-[10px]"
                />
                <div className="hero-slant-frame relative h-[300px] w-full overflow-hidden border border-[#F07A1A]/50 bg-[#17171A] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.75)] sm:h-[370px] lg:h-[420px]">
                  <ParallaxImage
                    src="/media/home-hero.webp"
                    alt="Converz Media team collaborating under the glowing orange office logo"
                    priority
                    className="h-full w-full"
                    imageClassName="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0E0E10]/30 via-transparent to-[#F07A1A]/10"
                  />
                </div>
              </div>
            </TileEntrance>
          </div>
        </div>
      </section>

      {/* 2. CPL SECTION (cream-50: left heading + right 2x2 white cards) */}
      <section id="cpl-vs-cpi" className="relative scroll-mt-24 bg-[#FBF6F0] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <TileEntrance variant="E4" className="lg:col-span-4">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DB6410]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                Primary Service · CPL
              </p>
              <h2 className="font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-[#17171A] sm:text-4xl">
                Cost Per Lead (CPL)
                <span className="block text-[#F07A1A]">Lead Generation</span>
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#5B5650] sm:text-base sm:leading-7">
                {page.services.primary.description}
              </p>
            </TileEntrance>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {page.services.primary.highlights.map((item, idx) => {
                const Icon = CPL_ICONS[idx % CPL_ICONS.length] ?? Target;
                return (
                  <TileEntrance key={item.title} variant="E2" index={idx} stagger={0.08}>
                    <div className="group flex h-full items-start gap-4 rounded-[20px] border border-[#EFE4D8] bg-white p-6 shadow-[0_1px_2px_rgba(14,14,16,0.04),0_10px_28px_-14px_rgba(14,14,16,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_18px_36px_-16px_rgba(240,122,26,0.22)]">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-heading text-base font-bold text-[#17171A]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-[#5B5650]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </TileEntrance>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRAFFIC CHANNELS (left heading + right 4 tall dark image tiles; swipe row on mobile) */}
      <section className="relative overflow-hidden border-y border-[#EFE4D8] bg-[#F5ECE1] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid min-w-0 items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-3">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DB6410]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                {page.trafficSources.eyebrow}
              </p>
              <h2 className="font-heading text-2xl font-extrabold leading-[1.14] tracking-tight text-[#17171A] sm:text-3xl">
                {page.trafficSources.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#5B5650]">
                {page.trafficSources.subtitle}
              </p>
            </div>

            <div className="flex min-w-0 max-w-full gap-4 overflow-x-auto pb-2 lg:col-span-9 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
              {page.trafficSources.items.map((item, idx) => {
                const entrances: EntranceVariant[] = ["E1", "E2", "E3", "E4"];
                const hovers: HoverVariant[] = ["H5", "H1", "H8", "H2"];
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

                return (
                  <TileEntrance
                    key={item.title}
                    variant={entrances[idx] ?? "E1"}
                    index={idx}
                    stagger={0.09}
                    className="w-[240px] shrink-0 lg:w-auto"
                  >
                    <TileHoverCard
                      hover={hovers[idx] ?? "H5"}
                      accentColor="#F07A1A"
                      className="h-full rounded-[20px] shadow-md"
                    >
                      <div className="group relative flex min-h-[250px] h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#232326] bg-[#17171A] p-5">
                        <Image
                          src={TRAFFIC_IMAGES[idx % TRAFFIC_IMAGES.length] ?? "/media/channel-social.webp"}
                          alt={item.title}
                          fill
                          sizes="(max-width: 1024px) 240px, 22vw"
                          className="tile-h5-img object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/92 via-[#0E0E10]/48 to-[#0E0E10]/20"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-[#F07A1A]/25 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                        />
                        <div className="relative z-10 flex h-11 w-fit items-center justify-center rounded-xl border border-[#F07A1A]/40 bg-[#0E0E10]/65 px-2.5 text-[#F7A23B] backdrop-blur-sm">
                          {iconNode}
                        </div>
                        <div className="relative z-10 mt-10">
                          <h3 className="font-heading text-base font-bold leading-snug text-white">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-[#B9B3AC]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </TileHoverCard>
                  </TileEntrance>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE VERTICALS (4 image cards + Additional Verticals white bar) */}
      <section className="bg-[#FBF6F0] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DB6410]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                {page.verticalsSection.eyebrow}
              </p>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#17171A] sm:text-4xl">
                Focused on Four Core US CPL Verticals
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5B5650] sm:text-base">
                {page.verticalsSection.subtitle}
              </p>
            </div>
            <Link
              href={page.verticalsSection.cta.href}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[10px] border border-[#F07A1A] bg-transparent px-6 text-sm font-semibold text-[#DB6410] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FDE6D0]"
            >
              {page.verticalsSection.cta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 4 Core Vertical Image Cards */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {primaryVerticals.map((v, idx) => {
              const Icon = getIcon(v.icon);
              const img = VERTICAL_BACKDROPS[v.slug] ?? "/media/vertical-auto-insurance.webp";
              return (
                <TileEntrance key={v.slug} variant="E6" index={idx} stagger={0.08}>
                  <Link
                    href={`/verticals/${v.slug}`}
                    className="group relative flex h-[220px] flex-col justify-end overflow-hidden rounded-[22px] border border-[#232326] bg-[#17171A] p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_22px_40px_-16px_rgba(240,122,26,0.3)]"
                  >
                    <Image
                      src={img}
                      alt={v.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/92 via-[#0E0E10]/32 to-transparent"
                    />
                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F07A1A]/20 text-[#F7A23B] backdrop-blur-sm">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="truncate font-heading text-base font-bold text-white">
                          {v.name}
                        </h3>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#0E0E10]/55 text-white transition-colors group-hover:border-[#F07A1A] group-hover:bg-[#F07A1A]">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </TileEntrance>
              );
            })}
          </div>

          {/* Additional Verticals white rounded bar */}
          <div className="mt-6 flex flex-col divide-y divide-[#EFE4D8] rounded-2xl border border-[#EFE4D8] bg-white px-5 py-3 shadow-sm md:flex-row md:items-center md:justify-between md:divide-x md:divide-y-0 md:px-6 md:py-4">
            <span className="pb-2.5 font-heading text-xs font-bold uppercase tracking-wider text-[#17171A] md:pb-0 md:pr-6">
              Additional Verticals
            </span>
            <div className="grid flex-1 grid-cols-2 gap-3 pt-3 sm:grid-cols-4 md:gap-4 md:pl-6 md:pt-0">
              {additionalVerticals.map((v) => {
                const Icon = getIcon(v.icon);
                return (
                  <Link
                    key={v.slug}
                    href={`/verticals/${v.slug}`}
                    className="group flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-sm font-semibold text-[#17171A] transition-colors hover:bg-[#F5ECE1] hover:text-[#DB6410]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#F07A1A]" aria-hidden="true" />
                    <span className="truncate">{v.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROCESS (4 steps with orange line icons and orange arrows between) */}
      <section className="border-y border-[#EFE4D8] bg-[#F5ECE1] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DB6410]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                {page.process.eyebrow}
              </p>
              <h2 className="font-heading text-2xl font-extrabold leading-[1.15] tracking-tight text-[#17171A] sm:text-3xl">
                {page.process.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#5B5650]">{page.process.subtitle}</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-4">
              {page.process.steps.map((step, idx) => {
                const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length] ?? ClipboardList;
                return (
                  <TileEntrance
                    key={step.number}
                    variant="E13"
                    index={idx}
                    stagger={0.1}
                    className="relative"
                  >
                    <div className="flex h-full flex-col rounded-2xl border border-[#EFE4D8] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F07A1A]">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-bold text-[#F07A1A]">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="font-heading text-base font-bold text-[#17171A]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-[#5B5650]">
                        {step.description}
                      </p>
                    </div>
                    {idx < page.process.steps.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-[#F07A1A] lg:block"
                      />
                    )}
                  </TileEntrance>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TWO CARDS SIDE BY SIDE (Dark Quality & Validation + Light Tracking & Reporting) */}
      <section className="bg-[#FBF6F0] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Dark Card */}
            <TileEntrance variant="E12" direction="left" className="lg:col-span-6">
              <div className="relative h-full overflow-hidden rounded-[24px] border border-[#232326] bg-[#17171A] p-7 text-white shadow-[0_24px_60px_-24px_rgba(14,14,16,0.45)] sm:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full opacity-35 blur-[85px]"
                  style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
                />
                <div className="relative grid gap-6 sm:grid-cols-12 sm:items-start">
                  <div className="sm:col-span-6">
                    <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F7A23B]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                      {page.quality.eyebrow}
                    </p>
                    <h2 className="font-heading text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl">
                      {page.quality.title}
                    </h2>
                    <p className="mt-3 text-xs leading-5 text-[#B9B3AC]">
                      {page.quality.subtitle}
                    </p>
                  </div>

                  <ul className="space-y-3 sm:col-span-6">
                    {page.quality.checks.map((check) => (
                      <li key={check.label} className="flex items-center gap-3 text-sm font-medium text-white">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F07A1A] text-white">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{check.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TileEntrance>

            {/* Right Light Card */}
            <TileEntrance variant="E12" direction="right" index={1} className="lg:col-span-6">
              <div className="grid h-full gap-6 rounded-[24px] border border-[#EFE4D8] bg-[#F5ECE1] p-7 shadow-sm sm:grid-cols-12 sm:items-center sm:p-9">
                <div className="sm:col-span-6">
                  <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#DB6410]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                    {page.reporting.eyebrow}
                  </p>
                  <h2 className="font-heading text-2xl font-extrabold leading-[1.15] text-[#17171A] sm:text-3xl">
                    {page.reporting.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#5B5650]">
                    {page.reporting.subtitle}
                  </p>
                </div>

                <div className="sm:col-span-6">
                  <ReportingTrendCard labels={page.reporting.mockup.channelLabels} />
                </div>
              </div>
            </TileEntrance>
          </div>
        </div>
      </section>

      {/* 7. PARTNERSHIP (left heading + right Dark Advertisers & Light Publishers cards) */}
      <section className="border-y border-[#EFE4D8] bg-[#F5ECE1] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DB6410]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                {page.partners.eyebrow}
              </p>
              <h2 className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-[#17171A]">
                {page.partners.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#5B5650]">{page.partners.subtitle}</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {/* Dark Advertisers Card */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#232326] bg-[#17171A] p-7 text-white shadow-lg">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full opacity-40 blur-[70px]"
                  style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
                />
                <div className="relative">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#F07A1A]/15 text-[#F7A23B]">
                    <Handshake className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-extrabold text-white">For Advertisers</h3>
                  <p className="mt-1 text-xs font-semibold text-[#F7A23B]">
                    {page.partners.advertiser.title}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#B9B3AC]">
                    {page.partners.advertiser.description}
                  </p>
                </div>
                <div className="relative mt-6">
                  <MagneticButton href={page.partners.advertiser.cta.href} variant="theme">
                    {page.partners.advertiser.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>

              {/* Light Publishers Card */}
              <div className="flex flex-col justify-between rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F07A1A]">
                <div>
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-extrabold text-[#17171A]">
                    For Publishers
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#DB6410]">
                    {page.partners.publisher.title}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#5B5650]">
                    {page.partners.publisher.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={page.partners.publisher.cta.href}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-[#F07A1A] bg-transparent px-6 text-sm font-semibold text-[#DB6410] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FDE6D0]"
                  >
                    {page.partners.publisher.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ (left heading + right accordion with first item open) */}
      <section className="bg-[#FBF6F0] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DB6410]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                {page.faq.eyebrow}
              </p>
              <h2 className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-[#17171A]">
                {page.faq.title}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={page.faq.items} withJsonLd defaultOpenFirst />
            </div>
          </div>
        </div>
      </section>

      {/* 9. CTA BAND (rounded ink-950 card with breathing orange edge glow) */}
      <section className="bg-[#FBF6F0] pb-16 pt-4 sm:pb-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[24px] border border-[#232326] bg-[#0E0E10] px-6 py-12 shadow-[0_28px_64px_-24px_rgba(14,14,16,0.5)] sm:px-12 sm:py-14">
            <div
              aria-hidden="true"
              className="orange-glow-breathe pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-[95px]"
              style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
            />
            <div
              aria-hidden="true"
              className="orange-glow-breathe pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[95px]"
              style={{ background: "radial-gradient(circle, #F7A23B 0%, transparent 70%)" }}
            />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Ready to Scale with <span className="text-[#F07A1A]">Quality Leads?</span>
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#B9B3AC] sm:text-base">
                  {page.finalCta.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3.5">
                <MagneticButton href={page.finalCta.primaryButton.href} variant="theme">
                  {page.finalCta.primaryButton.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                {page.finalCta.secondaryButton && (
                  <MagneticButton href={page.finalCta.secondaryButton.href} variant="outline-light">
                    {page.finalCta.secondaryButton.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTheme>
  );
}
