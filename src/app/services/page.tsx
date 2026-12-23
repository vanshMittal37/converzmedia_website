import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PageTheme } from "@/components/page-theme";
import {
  FloatingGlassCard,
  GradientBlobs,
  MagneticButton,
  ParallaxImage,
  RevealText,
} from "@/components/motion/index";
import {
  BlueCursorRipple,
  CampaignStickyCounter,
  CpiFeatureMicroIcon,
  DeliveryFlowGrid,
  EmailFlyIcon,
  LeadTypeMicroIcon,
  MediaBuyingMicroIcon,
  MetaSocialBurstIcon,
  NetworkNodesIcon,
  PaidSocialMegaphoneIcon,
  TileEntrance,
  TileHoverCard,
  type EntranceVariant,
  type HoverVariant,
} from "@/components/motion/tiles";
import { FAQAccordion, Section, SectionHeading } from "@/components/sections";
import { getAllVerticals, getServicesPageContent, getSiteContent } from "@/lib/content";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const page = getServicesPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/services",
    ogImage: page.seo.ogImage,
  });
}

const TRAFFIC_IMAGES = [
  "/media/brand-home-hero.jpg",
  "/media/brand-media-buying.jpg",
  "/media/brand-dashboard.jpg",
  "/media/brand-publishers.jpg",
];

const MGMT_IMAGES = [
  "/media/brand-team.jpg",
  "/media/brand-media-buying.jpg",
  "/media/brand-home-hero.jpg",
  "/media/brand-quality.jpg",
  "/media/brand-meeting.jpg",
];

export default function ServicesPage() {
  const site = getSiteContent();
  const page = getServicesPageContent();
  const verticals = getAllVerticals();
  const verticalMap = new Map(verticals.map((v) => [v.slug, v]));

  return (
    <PageTheme theme={page.theme ?? "services"}>
      <JsonLd
        data={buildServiceJsonLd({
          name: page.cplSection.title,
          serviceType: "Cost Per Lead (CPL) Lead Generation",
          description: page.cplSection.description,
          path: "/services#cpl",
        })}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: page.cpiSection.title,
          serviceType: "Cost Per Install (CPI) Mobile App Acquisition",
          description: page.cpiSection.description,
          path: "/services#cpi",
        })}
      />

      {/* 1. FULL-BLEED PHOTO HERO: Teal -> Emerald overlay + RevealText + Breadcrumb + Floating Glass Chips */}
      <section className="relative overflow-hidden bg-[#0B1B3F] pb-20 pt-14 sm:pb-28 sm:pt-20">
        <ParallaxImage
          src="/media/brand-media-buying.jpg"
          alt="Teal and emerald glass prisms representing ConverzMedia services"
          priority
          className="absolute inset-0"
          imageClassName="opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(13,148,136,0.78) 52%, rgba(16,185,129,0.62) 100%)",
          }}
        />
        <GradientBlobs />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 [&_a]:text-slate-200 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-300">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: page.hero.eyebrow, path: "/services" },
              ]}
            />
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#34D399]" aria-hidden="true" />
                {page.hero.eyebrow}
              </span>

              <RevealText
                as="h1"
                text={page.hero.title}
                highlightPhrase="Around Results"
                className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                highlightClassName="bg-gradient-to-r from-[#5EEAD4] via-[#FFFFFF] to-[#6EE7B7] bg-clip-text text-transparent"
              />

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
                {page.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton href={page.hero.primaryButton.href} variant="amber">
                  {page.hero.primaryButton.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton href={page.hero.secondaryButton.href} variant="outline-light">
                  {page.hero.secondaryButton.label}
                </MagneticButton>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <TileEntrance variant="E8" index={0} stagger={0.14}>
                <FloatingGlassCard
                  label="CPL Primary Model"
                  sublabel="Pay for qualified US leads"
                  icon="check"
                  delay={0}
                />
              </TileEntrance>
              <TileEntrance variant="E8" index={1} stagger={0.14}>
                <FloatingGlassCard
                  label="Real-Time API & Ping-Post"
                  sublabel="Schema-matched delivery"
                  icon="zap"
                  delay={0.9}
                  className="sm:ml-6"
                />
              </TileEntrance>
              <TileEntrance variant="E8" index={2} stagger={0.14}>
                <FloatingGlassCard
                  label="Secondary CPI Service"
                  sublabel="Clean iOS & Android installs"
                  icon="shield"
                  delay={1.8}
                />
              </TileEntrance>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Sub-Nav */}
      <nav
        aria-label="Service sections"
        className="sticky top-[76px] z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1240px] gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {page.subNav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="theme-pill shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-transform hover:-translate-y-0.5 sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 2. WHITE: Split CPL Showcase + Delivery Bento */}
      <Section id={page.cplSection.id} variant="white" className="scroll-mt-32">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Badge className="theme-gradient-bg mb-4 border-0 text-white">
              {page.cplSection.badge}
            </Badge>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#0B1B3F] sm:text-4xl">
              {page.cplSection.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-[#475569] sm:text-lg">
              {page.cplSection.description}
            </p>
            <div className="theme-soft-bg mt-6 rounded-2xl border p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1B3F]">
                {page.cplSection.pricingTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-[#334155]">
                {page.cplSection.pricingDescription}
              </p>
            </div>
            <div className="mt-7">
              <MagneticButton href={page.cplSection.cta.href} variant="amber">
                {page.cplSection.cta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#CCFBF1] shadow-2xl">
              <Image
                src="/media/brand-team.jpg"
                alt="US CPL lead generation strategy"
                width={680}
                height={460}
                className="h-80 w-full object-cover sm:h-96"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(13,148,136,0.1) 0%, rgba(11,27,63,0.78) 100%)",
                }}
              />
              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {page.cplSection.leadTypes.map((lt) => (
                  <div
                    key={lt.title}
                    className="rounded-xl border border-white/25 bg-white/15 px-3 py-2.5 text-center text-xs font-bold text-white backdrop-blur-md"
                  >
                    {lt.title}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Lead Types: E12 skew-in + H4 + custom micro-icons */}
        <div className="mt-14">
          <h3 className="font-heading text-xl font-bold text-[#0B1B3F]">
            {page.cplSection.leadTypesTitle}
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {page.cplSection.leadTypes.map((lt, idx) => (
              <TileEntrance
                key={lt.title}
                variant="E12"
                index={idx}
                direction={idx % 2 === 0 ? "left" : "right"}
                stagger={0.12}
              >
                <TileHoverCard hover="H4" accentColor="#0D9488" className="h-full rounded-2xl">
                  <div className="flex h-full flex-col rounded-2xl border border-[#CCFBF1] bg-[#F0FDFA]/55 p-6">
                    <div className="theme-icon-chip mb-4 flex h-11 w-11 items-center justify-center rounded-xl">
                      <LeadTypeMicroIcon index={idx} />
                    </div>
                    <h4 className="font-heading text-lg font-bold text-[#0B1B3F]">{lt.title}</h4>
                    <p className="mt-1.5 text-sm leading-6 text-[#475569]">{lt.description}</p>
                  </div>
                </TileHoverCard>
              </TileEntrance>
            ))}
          </div>
        </div>

        {/* 3. Delivery Methods: E5 + flowing data packets -> CRM */}
        <div className="mt-14">
          <h3 className="font-heading text-xl font-bold text-[#0B1B3F]">
            {page.cplSection.deliveryTitle}
          </h3>
          <div className="mt-5">
            <DeliveryFlowGrid
              methods={page.cplSection.deliveryMethods.map((m) => ({
                title: m.title,
                description: m.description,
              }))}
            />
          </div>
        </div>
      </Section>

      {/* 4. DARK NAVY/TEAL BAND: Traffic Solutions reusing the 4 unique Home channel components */}
      <section id={page.trafficSolutions.id} className="relative scroll-mt-32 overflow-hidden bg-[#0B1B3F] py-20 text-white">
        <GradientBlobs className="opacity-65" />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={page.trafficSolutions.eyebrow}
            title={page.trafficSolutions.title}
            subtext={page.trafficSolutions.subtitle}
            tone="navy"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-12">
            {page.trafficSolutions.items.map((channel, idx) => {
              const span = idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
              const entrances: EntranceVariant[] = ["E1", "E2", "E3", "E4"];
              const hovers: HoverVariant[] = ["H5", "H1", "H8", "H2"];
              const accents = ["#1D5BFF", "#7C3AED", "#06B6D4", "#38BDF8"];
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

              const cardInner = (
                <div className="relative flex min-h-[265px] h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/15 p-7">
                  <Image
                    src={TRAFFIC_IMAGES[idx % TRAFFIC_IMAGES.length] ?? "/media/brand-media-buying.jpg"}
                    alt={channel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="tile-h5-img object-cover opacity-40 transition-transform duration-700"
                  />
                  <div
                    aria-hidden="true"
                    className="tile-h5-overlay absolute inset-0 transition-all duration-500"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(11,27,63,0.9) 0%, rgba(13,148,136,0.75) 100%)",
                    }}
                  />
                  <div className="relative z-10 flex h-14 w-fit items-center justify-center rounded-2xl border border-white/25 bg-white/15 px-3 text-white backdrop-blur-md">
                    {iconNode}
                  </div>
                  <div className="relative z-10 mt-6">
                    <h3 className="font-heading text-2xl font-extrabold text-white">
                      {channel.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-100">{channel.howItWorks}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {channel.bestFitSlugs.map((slug) => {
                        const v = verticalMap.get(slug);
                        if (!v) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/verticals/${v.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0B1B3F] transition-transform hover:-translate-y-0.5"
                          >
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: v.color }}
                              aria-hidden="true"
                            />
                            {v.shortName}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );

              return (
                <TileEntrance
                  key={channel.title}
                  variant={entrances[idx] ?? "E1"}
                  index={idx}
                  stagger={0.12}
                  className={span}
                >
                  <TileHoverCard
                    hover={hovers[idx] ?? "H4"}
                    accentColor={accents[idx] ?? "#0D9488"}
                    className="h-full rounded-3xl shadow-xl"
                  >
                    {idx === 0 ? <BlueCursorRipple className="rounded-3xl">{cardInner}</BlueCursorRipple> : cardInner}
                  </TileHoverCard>
                </TileEntrance>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SOFT TINTED: Media Buying Bento Grid — E7 zoom-out + H1 tilt + micro-icons */}
      <Section id={page.mediaBuying.id} variant="tinted" className="scroll-mt-32">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={page.mediaBuying.eyebrow}
              title={page.mediaBuying.title}
              subtext={page.mediaBuying.subtitle}
            />
            <div className="relative mt-8 overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/media/brand-dashboard.jpg"
                alt="In-house media buying & optimization"
                width={600}
                height={380}
                className="h-64 w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(13,148,136,0.12) 0%, rgba(11,27,63,0.7) 100%)",
                }}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {page.mediaBuying.items.map((item, idx) => (
              <TileEntrance
                key={item.title}
                variant="E7"
                index={idx}
                stagger={0.1}
                className={idx === 4 ? "sm:col-span-2" : ""}
              >
                <TileHoverCard hover="H1" accentColor="#0D9488" className="h-full rounded-2xl">
                  <div className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                    <div className="theme-icon-chip mb-4 flex h-11 w-11 items-center justify-center rounded-xl">
                      <MediaBuyingMicroIcon index={idx} />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0B1B3F]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#475569]">{item.description}</p>
                  </div>
                </TileHoverCard>
              </TileEntrance>
            ))}
          </div>
        </div>
      </Section>

      {/* 6. WHITE: Campaign Management StickyStory + Progress Line + Counting Numbers */}
      <Section id={page.campaignManagement.id} variant="white" className="scroll-mt-32">
        <SectionHeading
          eyebrow={page.campaignManagement.eyebrow}
          title={page.campaignManagement.title}
          subtext={page.campaignManagement.subtitle}
          className="mb-14"
        />
        <CampaignStickyCounter
          steps={page.campaignManagement.steps.map((s, idx) => ({
            number: s.number,
            title: s.title,
            description: s.description,
            image: MGMT_IMAGES[idx % MGMT_IMAGES.length] ?? "/media/brand-team.jpg",
            imageAlt: `${s.title} — Campaign Management`,
          }))}
        />
      </Section>

      {/* 7. SOFT TINTED: CPI Secondary Spotlight — E3 flip + H8 shine + micro-icons */}
      <Section id={page.cpiSection.id} variant="tinted" className="scroll-mt-32">
        <div className="overflow-hidden rounded-3xl border border-[#A5F3FC] bg-white shadow-xl">
          <div className="grid lg:grid-cols-12">
            <div className="relative min-h-[240px] lg:col-span-4">
              <Image
                src="/media/brand-media-buying.jpg"
                alt="Mobile app install CPI secondary service"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(6,182,212,0.75) 0%, rgba(11,27,63,0.72) 100%)",
                }}
              />
              <div className="relative z-10 flex h-full flex-col justify-between p-7 text-white">
                <Badge variant="cyan" className="w-fit border-white/30 bg-white/95 text-[#0E7490]">
                  {page.cpiSection.badge}
                </Badge>
                <div className="mt-8">
                  <h2 className="font-heading text-2xl font-extrabold text-white">
                    {page.cpiSection.title}
                  </h2>
                </div>
              </div>
            </div>

            <div className="p-8 lg:col-span-8">
              <p className="text-base leading-7 text-[#475569]">{page.cpiSection.description}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {page.cpiSection.features.map((f, idx) => (
                  <TileEntrance key={f.title} variant="E3" index={idx} stagger={0.12}>
                    <TileHoverCard hover="H8" accentColor="#06B6D4" className="h-full rounded-2xl">
                      <div className="flex h-full flex-col rounded-2xl border border-[#CFFAFE] bg-[#ECFEFF]/45 p-5">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#06B6D4]/15 text-[#0E7490]">
                          <CpiFeatureMicroIcon index={idx} />
                        </div>
                        <h3 className="font-heading text-base font-bold text-[#0B1B3F]">{f.title}</h3>
                        <p className="mt-1.5 text-sm leading-6 text-[#475569]">{f.description}</p>
                      </div>
                    </TileHoverCard>
                  </TileEntrance>
                ))}
              </div>
              <div className="mt-6">
                <MagneticButton href={page.cpiSection.cta.href} variant="theme">
                  {page.cpiSection.cta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 7. FAQ */}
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

      {/* 8. FULL-WIDTH PARALLAX CTA BAND */}
      <section className="relative overflow-hidden py-24 text-center text-white">
        <ParallaxImage
          src="/media/brand-media-buying.jpg"
          alt="Launch a US CPL campaign"
          className="absolute inset-0"
          imageClassName="opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(13,148,136,0.82) 55%, rgba(16,185,129,0.75) 100%)",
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
