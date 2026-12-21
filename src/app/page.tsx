import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageTheme } from "@/components/page-theme";
import {
  FloatingGlassCard,
  GradientBlobs,
  HorizontalScroll,
  MagneticButton,
  Marquee,
  ParallaxImage,
  RevealText,
  StickyStory,
  TiltCard,
} from "@/components/motion/index";
import { FAQAccordion, Section, SectionHeading } from "@/components/sections";
import { ValidationMockup } from "@/components/home/validation-mockup";
import { AnimatedReportingChart } from "@/components/home/animated-reporting-chart";
import { AnimatedQualityChecklist } from "@/components/home/animated-quality-checklist";
import { getAllVerticals, getHomePageContent } from "@/lib/content";
import { getIcon } from "@/lib/icons";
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
  "/media/hero-home.jpg",
  "/media/hero-about.jpg",
  "/media/hero-contact.jpg",
  "/media/hero-publishers.jpg",
];

const VERTICAL_BACKDROPS: Record<string, string> = {
  "auto-insurance": "/media/hero-home.jpg",
  "home-insurance": "/media/hero-about.jpg",
  education: "/media/team-collab.jpg",
  loans: "/media/hero-services.jpg",
  "debt-relief": "/media/hero-quality.jpg",
  sweepstakes: "/media/hero-contact.jpg",
  gaming: "/media/hero-publishers.jpg",
  "app-installs": "/media/hero-advertisers.jpg",
};

const STORY_IMAGES = [
  "/media/team-collab.jpg",
  "/media/hero-home.jpg",
  "/media/hero-services.jpg",
  "/media/hero-advertisers.jpg",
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
      {/* 1. FULL-SCREEN HERO: ParallaxImage + diagonal theme overlay + GradientBlobs + RevealText + 2 MagneticButtons + FloatingGlassCards + scroll-down indicator */}
      <section className="relative flex min-h-[calc(100svh-76px)] items-center overflow-hidden bg-[#0B1B3F] py-16 sm:py-20">
        <ParallaxImage
          src={page.hero.backgroundImage ?? "/media/hero-home.jpg"}
          alt="Modern marketing team reviewing US CPL analytics on screens"
          priority
          className="absolute inset-0"
          imageClassName="opacity-55"
        />

        {/* Diagonal Theme Gradient Overlay (blue -> violet -> cyan) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(37,99,235,0.74) 45%, rgba(124,58,237,0.64) 72%, rgba(6,182,212,0.58) 100%)",
          }}
        />
        <GradientBlobs />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                {page.hero.eyebrow}
              </span>

              <RevealText
                as="h1"
                text={page.hero.title}
                highlightPhrase="Real, Verified Customers"
                className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
                highlightClassName="bg-gradient-to-r from-[#38BDF8] via-[#FFFFFF] to-[#67E8F9] bg-clip-text text-transparent"
              />

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
                {page.hero.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton href={page.hero.primaryButton.href} variant="amber">
                  {page.hero.primaryButton.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton href={page.hero.secondaryButton.href} variant="outline-light">
                  {page.hero.secondaryButton.label}
                </MagneticButton>
              </div>
            </div>

            {/* Orbiting Floating Glass UI Cards */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-3xl border border-white/25 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
                <div className="relative h-64 overflow-hidden rounded-2xl sm:h-72">
                  <Image
                    src="/media/team-collab.jpg"
                    alt="US performance campaign strategists collaborating"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(11,27,63,0.12) 0%, rgba(11,27,63,0.6) 100%)",
                    }}
                  />
                </div>

                <div className="mt-3 grid gap-2.5 sm:grid-cols-1">
                  <FloatingGlassCard
                    label="Lead validated ✓"
                    sublabel="Dedupe, syntax & geo matched"
                    icon="check"
                    delay={0}
                  />
                  <FloatingGlassCard
                    label="Consent captured"
                    sublabel="Clear affirmative disclosure"
                    icon="shield"
                    delay={0.9}
                  />
                  <FloatingGlassCard
                    label="Delivered to CRM in real time"
                    sublabel="Sub-ID tagged API / ping-post"
                    icon="zap"
                    delay={1.7}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Scroll-down indicator */}
          <a
            href="#cpl-vs-cpi"
            aria-label="Scroll down"
            className="mt-12 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-200 transition-colors hover:text-white lg:mt-16"
          >
            <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
            Scroll to explore
          </a>
        </div>
      </section>

      {/* 2. KEYWORD MARQUEE */}
      <Marquee items={marqueeKeywords} />

      {/* 3. CPL vs CPI: Big split section — CPL large image card, CPI smaller tilted card */}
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
            {/* Large CPL Image Card */}
            <div className="lg:col-span-8">
              <div className="group relative h-full overflow-hidden rounded-3xl border border-[#BFDBFE] bg-[#0B1B3F] shadow-[0_24px_60px_-22px_rgba(37,99,235,0.32)]">
                <Image
                  src="/media/hero-advertisers.jpg"
                  alt="US CPL Lead Generation platform"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover opacity-45 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(37,99,235,0.78) 60%, rgba(124,58,237,0.62) 100%)",
                  }}
                />
                <div className="relative z-10 p-8 sm:p-10">
                  <Badge className="mb-4 border-0 bg-[#F59E0B] text-[#0B1B3F]">
                    {page.services.primary.badge}
                  </Badge>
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
            </div>

            {/* Smaller Tilted CPI Card */}
            <div className="lg:col-span-4">
              <TiltCard className="flex h-full flex-col rounded-3xl border border-[#A5F3FC] bg-white shadow-[0_18px_40px_-18px_rgba(6,182,212,0.3)] lg:rotate-1">
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src="/media/hero-services.jpg"
                    alt="Mobile app install CPI secondary service"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(6,182,212,0.72) 0%, rgba(11,27,63,0.6) 100%)",
                    }}
                  />
                  <Badge variant="cyan" className="absolute left-5 top-5 border-white/30 bg-white/95 text-[#0E7490]">
                    {page.services.secondary.badge}
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-heading text-2xl font-extrabold text-[#0B1B3F]">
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
              </TiltCard>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. TRAFFIC CHANNELS: Bento grid of 4 image tiles with hover zoom & color overlay */}
      <Section variant="slate">
        <SectionHeading
          eyebrow={page.trafficSources.eyebrow}
          title={page.trafficSources.title}
          subtext={page.trafficSources.subtitle}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {page.trafficSources.items.map((item, idx) => {
            const Icon = getIcon(item.icon);
            const spanClass =
              idx === 0
                ? "md:col-span-7 min-h-[280px]"
                : idx === 1
                  ? "md:col-span-5 min-h-[280px]"
                  : idx === 2
                    ? "md:col-span-5 min-h-[250px]"
                    : "md:col-span-7 min-h-[250px]";
            const overlays = [
              "linear-gradient(135deg, rgba(37,99,235,0.84) 0%, rgba(11,27,63,0.82) 100%)",
              "linear-gradient(135deg, rgba(124,58,237,0.84) 0%, rgba(11,27,63,0.82) 100%)",
              "linear-gradient(135deg, rgba(6,182,212,0.82) 0%, rgba(11,27,63,0.84) 100%)",
              "linear-gradient(135deg, rgba(11,27,63,0.88) 0%, rgba(37,99,235,0.78) 100%)",
            ];

            return (
              <div
                key={item.title}
                className={`group relative overflow-hidden rounded-3xl shadow-lg ${spanClass}`}
              >
                <Image
                  src={TRAFFIC_IMAGES[idx % TRAFFIC_IMAGES.length] ?? "/media/hero-home.jpg"}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: overlays[idx % overlays.length] }}
                />
                <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-white backdrop-blur-md">
                    <Icon className="h-6 w-6" aria-hidden="true" />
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
          })}
        </div>
      </Section>

      {/* 5. VERTICALS: HorizontalScroll of 8 tall image cards */}
      <section className="overflow-hidden bg-white py-20">
        <div className="mx-auto mb-10 max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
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
        </div>

        <HorizontalScroll className="px-4 sm:px-6 lg:px-8">
          {verticals.map((v) => {
            const Icon = getIcon(v.icon);
            const img = VERTICAL_BACKDROPS[v.slug] ?? "/media/hero-home.jpg";
            return (
              <Link
                key={v.slug}
                href={`/verticals/${v.slug}`}
                className="group relative flex h-[400px] w-[280px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl p-6 shadow-xl transition-transform duration-300 hover:-translate-y-2 sm:w-[310px]"
              >
                <Image
                  src={img}
                  alt={v.name}
                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, ${hexToRgba(v.color, 0.35)} 0%, ${hexToRgba(v.color, 0.85)} 65%, rgba(11,27,63,0.95) 100%)`,
                  }}
                />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white backdrop-blur-md">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0B1B3F]">
                    {v.model}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-heading text-2xl font-extrabold text-white">{v.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-100">{v.cardSummary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-white transition-transform group-hover:translate-x-1">
                    Explore
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </HorizontalScroll>
      </section>

      {/* 6. PROCESS (Understand, Activate, Optimize, Scale): StickyStory with DrawLine */}
      <Section variant="slate">
        <SectionHeading
          eyebrow={page.process.eyebrow}
          title={page.process.title}
          subtext={page.process.subtitle}
          className="mb-14"
        />
        <StickyStory
          steps={page.process.steps.map((s, idx) => ({
            number: s.number,
            title: s.title,
            description: s.description,
            image: STORY_IMAGES[idx % STORY_IMAGES.length] ?? "/media/team-collab.jpg",
            imageAlt: `${s.title} — ConverzMedia campaign step`,
          }))}
        />
      </Section>

      {/* 7. LEAD QUALITY: Dark navy section with glowing theme lines, animated checklist & pipeline mockup */}
      <section className="relative overflow-hidden bg-[#0B1B3F] py-20 text-white">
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
                <AnimatedQualityChecklist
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
              <ValidationMockup mockup={page.quality.mockup} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. REPORTING: Animated SVG chart lines drawing in (labels only, no fake numbers) */}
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
              {page.reporting.bullets.map((bullet) => {
                const Icon = getIcon(bullet.icon);
                return (
                  <div
                    key={bullet.title}
                    className="card-tilt flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm"
                  >
                    <div className="theme-icon-chip flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0B1B3F]">
                        {bullet.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#475569]">
                        {bullet.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      {/* 9. ADVERTISERS vs PUBLISHERS: Two large expanding image panels */}
      <Section variant="white">
        <SectionHeading
          eyebrow={page.partners.eyebrow}
          title={page.partners.title}
          subtext={page.partners.subtitle}
          align="center"
        />

        <div className="mt-12 flex flex-col gap-5 lg:flex-row">
          {/* Advertiser Panel */}
          <div className="group relative flex min-h-[380px] flex-1 flex-col justify-end overflow-hidden rounded-3xl p-8 shadow-xl transition-all duration-500 lg:hover:flex-[1.35]">
            <Image
              src="/media/hero-advertisers.jpg"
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
                  "linear-gradient(180deg, rgba(11,27,63,0.28) 0%, rgba(11,27,63,0.92) 85%)",
              }}
            />
            <div className="relative z-10">
              <Badge className="mb-3 border-0 bg-[#F59E0B] text-[#0B1B3F]">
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

          {/* Publisher Panel */}
          <div className="group relative flex min-h-[380px] flex-1 flex-col justify-end overflow-hidden rounded-3xl p-8 shadow-xl transition-all duration-500 lg:hover:flex-[1.35]">
            <Image
              src="/media/hero-publishers.jpg"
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
                  "linear-gradient(180deg, rgba(147,51,234,0.28) 0%, rgba(11,27,63,0.92) 85%)",
              }}
            />
            <div className="relative z-10">
              <Badge className="mb-3 border-white/30 bg-white/90 text-[#6B21A8]">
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
          src="/media/hero-home.jpg"
          alt="Start your US CPL campaign"
          className="absolute inset-0"
          imageClassName="opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(37,99,235,0.82) 50%, rgba(124,58,237,0.78) 100%)",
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
