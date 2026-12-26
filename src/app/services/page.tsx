import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DarkPageHero } from "@/components/dark-page-hero";
import { JsonLd } from "@/components/json-ld";
import { PageTheme } from "@/components/page-theme";
import { MagneticButton } from "@/components/motion/index";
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
import { CTABand, FAQAccordion, Section, SectionHeading } from "@/components/sections";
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
  "/media/channel-social.webp",
  "/media/channel-paid.webp",
  "/media/channel-email.webp",
  "/media/channel-publisher.webp",
];

const MGMT_IMAGES = [
  "/media/home-hero.webp",
  "/media/media-buying.webp",
  "/media/meeting.webp",
  "/media/quality.webp",
  "/media/team-work.webp",
];

export default function ServicesPage() {
  const site = getSiteContent();
  const page = getServicesPageContent();
  const verticals = getAllVerticals();
  const verticalMap = new Map(verticals.map((v) => [v.slug, v]));

  return (
    <PageTheme theme="services">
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

      {/* 1. HOME-STYLE INK-950 HERO */}
      <DarkPageHero
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/services" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="Around Results"
        subtitle={page.hero.subtitle}
        imageSrc="/media/media-buying.webp"
        imageAlt="Media buyer managing campaigns at dual monitors under warm orange LED light"
        primaryButton={page.hero.primaryButton}
        secondaryButton={page.hero.secondaryButton}
      />

      {/* Sticky Sub-Nav */}
      <nav
        aria-label="Service sections"
        className="sticky top-[76px] z-30 border-b border-[#EFE4D8] bg-[#FBF6F0]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1240px] gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {page.subNav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 rounded-full border border-[#FDE6D0] bg-white px-4 py-1.5 text-xs font-bold text-[#17171A] transition-colors hover:border-[#F07A1A] hover:bg-[#FDE6D0] sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 2. CREAM-50: Split CPL Showcase + Lead Types + Delivery Flow */}
      <Section id={page.cplSection.id} variant="white" className="scroll-mt-32">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DB6410]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
              {page.cplSection.badge}
            </p>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#17171A] sm:text-4xl">
              {page.cplSection.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-[#5B5650] sm:text-lg">
              {page.cplSection.description}
            </p>
            <div className="mt-6 rounded-2xl border border-[#FDE6D0] bg-[#F5ECE1] p-6">
              <h3 className="font-heading text-base font-bold text-[#17171A]">
                {page.cplSection.pricingTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-[#5B5650]">
                {page.cplSection.pricingDescription}
              </p>
            </div>
            <div className="mt-7">
              <MagneticButton href={page.cplSection.cta.href} variant="theme">
                {page.cplSection.cta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[24px] border border-[#232326] shadow-xl">
              <Image
                src="/media/home-hero.webp"
                alt="US CPL lead generation strategy team"
                width={680}
                height={460}
                className="h-80 w-full object-cover sm:h-96"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/85 via-[#0E0E10]/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {page.cplSection.leadTypes.map((lt) => (
                  <div
                    key={lt.title}
                    className="rounded-xl border border-white/20 bg-[#17171A]/85 px-3 py-2.5 text-center text-xs font-bold text-white backdrop-blur-md"
                  >
                    {lt.title}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="font-heading text-xl font-bold text-[#17171A]">
            {page.cplSection.leadTypesTitle}
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {page.cplSection.leadTypes.map((lt, idx) => (
              <TileEntrance
                key={lt.title}
                variant="E12"
                index={idx}
                direction={idx % 2 === 0 ? "left" : "right"}
                stagger={0.1}
              >
                <TileHoverCard hover="H4" accentColor="#F07A1A" className="h-full rounded-[20px]">
                  <div className="flex h-full flex-col rounded-[20px] border border-[#EFE4D8] bg-white p-6 shadow-sm">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                      <LeadTypeMicroIcon index={idx} />
                    </div>
                    <h4 className="font-heading text-lg font-bold text-[#17171A]">{lt.title}</h4>
                    <p className="mt-1.5 text-sm leading-6 text-[#5B5650]">{lt.description}</p>
                  </div>
                </TileHoverCard>
              </TileEntrance>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h3 className="font-heading text-xl font-bold text-[#17171A]">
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

      {/* 3. CREAM-100: Traffic Solutions Dark Image Tiles (4 unique animations) */}
      <Section id={page.trafficSolutions.id} variant="slate" className="scroll-mt-32">
        <SectionHeading
          eyebrow={page.trafficSolutions.eyebrow}
          title={page.trafficSolutions.title}
          subtext={page.trafficSolutions.subtitle}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {page.trafficSolutions.items.map((channel, idx) => {
            const span = idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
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

            const cardInner = (
              <div className="group relative flex min-h-[260px] h-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#232326] bg-[#17171A] p-7 text-white">
                <Image
                  src={TRAFFIC_IMAGES[idx % TRAFFIC_IMAGES.length] ?? "/media/channel-social.webp"}
                  alt={channel.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="tile-h5-img object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/92 via-[#0E0E10]/55 to-[#0E0E10]/25"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-14 -right-14 h-36 w-36 rounded-full bg-[#F07A1A]/25 blur-2xl"
                />
                <div className="relative z-10 flex h-12 w-fit items-center justify-center rounded-xl border border-[#F07A1A]/40 bg-[#0E0E10]/65 px-3 text-[#F7A23B] backdrop-blur-sm">
                  {iconNode}
                </div>
                <div className="relative z-10 mt-6">
                  <h3 className="font-heading text-2xl font-extrabold text-white">
                    {channel.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#B9B3AC]">{channel.howItWorks}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {channel.bestFitSlugs.map((slug) => {
                      const v = verticalMap.get(slug);
                      if (!v) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/verticals/${v.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#17171A] transition-colors hover:bg-[#FDE6D0]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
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
                stagger={0.1}
                className={span}
              >
                <TileHoverCard
                  hover={hovers[idx] ?? "H5"}
                  accentColor="#F07A1A"
                  className="h-full rounded-[22px] shadow-md"
                >
                  {idx === 0 ? (
                    <BlueCursorRipple className="rounded-[22px]">{cardInner}</BlueCursorRipple>
                  ) : (
                    cardInner
                  )}
                </TileHoverCard>
              </TileEntrance>
            );
          })}
        </div>
      </Section>

      {/* 4. CREAM-50: Media Buying Bento Grid (E7 + H1) */}
      <Section id={page.mediaBuying.id} variant="white" className="scroll-mt-32">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={page.mediaBuying.eyebrow}
              title={page.mediaBuying.title}
              subtext={page.mediaBuying.subtitle}
            />
            <div className="relative mt-8 overflow-hidden rounded-[24px] border border-[#EFE4D8] shadow-lg">
              <Image
                src="/media/dashboard.webp"
                alt="In-house media buying & optimization dashboard"
                width={600}
                height={380}
                className="h-64 w-full object-cover"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {page.mediaBuying.items.map((item, idx) => (
              <TileEntrance
                key={item.title}
                variant="E7"
                index={idx}
                stagger={0.08}
                className={idx === 4 ? "sm:col-span-2" : ""}
              >
                <TileHoverCard hover="H1" accentColor="#F07A1A" className="h-full rounded-[20px]">
                  <div className="flex h-full flex-col rounded-[20px] border border-[#EFE4D8] bg-white p-6 shadow-sm">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                      <MediaBuyingMicroIcon index={idx} />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#17171A]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#5B5650]">{item.description}</p>
                  </div>
                </TileHoverCard>
              </TileEntrance>
            ))}
          </div>
        </div>
      </Section>

      {/* 5. CREAM-100: Campaign Management StickyStory */}
      <Section id={page.campaignManagement.id} variant="slate" className="scroll-mt-32">
        <SectionHeading
          eyebrow={page.campaignManagement.eyebrow}
          title={page.campaignManagement.title}
          subtext={page.campaignManagement.subtitle}
          className="mb-12"
        />
        <CampaignStickyCounter
          steps={page.campaignManagement.steps.map((s, idx) => ({
            number: s.number,
            title: s.title,
            description: s.description,
            image: MGMT_IMAGES[idx % MGMT_IMAGES.length] ?? "/media/home-hero.webp",
            imageAlt: `${s.title} — Campaign Management`,
          }))}
        />
      </Section>

      {/* 6. CREAM-50: CPI Secondary Feature Split (Dark Left + Light Cards Right) */}
      <Section id={page.cpiSection.id} variant="white" className="scroll-mt-32">
        <div className="overflow-hidden rounded-[24px] border border-[#EFE4D8] bg-white shadow-md">
          <div className="grid lg:grid-cols-12">
            <div className="relative overflow-hidden bg-[#17171A] p-8 text-white lg:col-span-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full opacity-35 blur-[80px]"
                style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
              />
              <div className="relative flex h-full flex-col justify-between">
                <Badge variant="orange" className="w-fit">
                  {page.cpiSection.badge}
                </Badge>
                <div className="mt-8">
                  <h2 className="font-heading text-2xl font-extrabold text-white">
                    {page.cpiSection.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#B9B3AC]">
                    {page.cpiSection.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 lg:col-span-8">
              <div className="grid gap-4 sm:grid-cols-3">
                {page.cpiSection.features.map((f, idx) => (
                  <TileEntrance key={f.title} variant="E3" index={idx} stagger={0.1}>
                    <TileHoverCard hover="H8" accentColor="#F07A1A" className="h-full rounded-[20px]">
                      <div className="flex h-full flex-col rounded-[20px] border border-[#EFE4D8] bg-[#FBF6F0] p-5">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                          <CpiFeatureMicroIcon index={idx} />
                        </div>
                        <h3 className="font-heading text-base font-bold text-[#17171A]">{f.title}</h3>
                        <p className="mt-1.5 text-sm leading-6 text-[#5B5650]">{f.description}</p>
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

      {/* 7. CREAM-100: FAQ */}
      <Section variant="slate">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={page.faq.items} withJsonLd defaultOpenFirst />
          </div>
        </div>
      </Section>

      {/* 8. DARK INK-950 CTA BAND */}
      <CTABand
        title={page.finalCta.title}
        highlight="CPL"
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </PageTheme>
  );
}
