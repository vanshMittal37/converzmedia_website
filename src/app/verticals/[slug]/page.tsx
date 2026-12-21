import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { CTABand, FAQAccordion, Reveal, Section, SectionHeading } from "@/components/sections";
import { getAllVerticals, getSiteContent, getVerticalBySlug } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";
import { hexToRgba } from "@/lib/utils";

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

  const Icon = getIcon(vertical.icon);
  const otherVerticals = getAllVerticals().filter((v) => v.slug !== vertical.slug);

  // Check if client has uploaded /public/images/verticals/{slug}.webp yet
  const publicImgPath = path.join(process.cwd(), "public", vertical.image.src.replace(/^\//, ""));
  const hasRealImage = fs.existsSync(publicImgPath);

  return (
    <>
      <PageHero
        eyebrow={vertical.hero.eyebrow}
        title={vertical.hero.title}
        subtitle={vertical.hero.subtitle}
        accentColor={vertical.color}
        primaryButton={vertical.hero.primaryButton}
        secondaryButton={vertical.hero.secondaryButton}
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: site.ui.backToVerticals, path: "/verticals" },
          { name: vertical.name, path: `/verticals/${vertical.slug}` },
        ]}
      />

      {/* Overview + Image Slot */}
      <Section variant="white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#0B1B3F]">
              {vertical.overview.heading}
            </h2>
            <div className="mt-5 space-y-4">
              {vertical.overview.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="text-base leading-8 text-[#475569]">
                  {p}
                </p>
              ))}
            </div>
            {vertical.prelanderHref && (
              <div className="mt-7">
                <Button asChild variant="secondary">
                  <Link href={vertical.prelanderHref}>
                    Preview Interactive Prelander Flow
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            {hasRealImage ? (
              <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] shadow-[0_20px_48px_-20px_rgba(11,27,63,0.16)]">
                <Image
                  src={vertical.image.src}
                  alt={vertical.image.alt}
                  width={720}
                  height={480}
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : (
              <div
                className="flex aspect-[3/2] flex-col items-center justify-center rounded-3xl border p-8 text-center"
                style={{
                  background: `radial-gradient(circle at 25% 20%, ${hexToRgba(vertical.color, 0.16)} 0%, #F8FAFC 65%)`,
                  borderColor: hexToRgba(vertical.color, 0.25),
                }}
              >
                <div
                  className="flex h-20 w-20 items-center justify-center rounded-3xl shadow-sm"
                  style={{
                    backgroundColor: hexToRgba(vertical.color, 0.16),
                    color: vertical.color,
                  }}
                >
                  <Icon className="h-10 w-10" aria-hidden="true" />
                </div>
                <p className="mt-5 font-heading text-xl font-extrabold text-[#0B1B3F]">
                  {vertical.name}
                </p>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Image Slot: {vertical.image.src}
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </Section>

      {/* What Leads We Deliver (Lead Types + Data Fields Captured) */}
      <Section variant="slate">
        <Reveal>
          <SectionHeading
            eyebrow="What Leads We Deliver"
            title={`Lead types & qualification fields for ${vertical.shortName}.`}
          />
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-7">
              <h3 className="font-heading text-lg font-bold text-[#0B1B3F]">Lead Types</h3>
              <ul className="mt-4 space-y-3">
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
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              className="h-full rounded-2xl border p-7"
              style={{
                backgroundColor: hexToRgba(vertical.color, 0.05),
                borderColor: hexToRgba(vertical.color, 0.25),
              }}
            >
              <h3 className="font-heading text-lg font-bold text-[#0B1B3F]">
                Data Fields Captured
              </h3>
              <ul className="mt-4 space-y-3">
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
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Traffic Sources + Validation + Who It's For */}
      <Section variant="white">
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
              <h3 className="font-heading text-lg font-bold text-[#0B1B3F]">
                Traffic Sources Used
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {vertical.trafficSources.map((source) => (
                  <span
                    key={source}
                    className="rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1B3F]"
                  >
                    {source}
                  </span>
                ))}
              </div>
              <h4 className="mt-6 font-heading text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Delivery Options
              </h4>
              <ul className="mt-2.5 space-y-1.5">
                {vertical.deliveryOptions.map((opt) => (
                  <li key={opt} className="text-sm text-[#475569]">
                    • {opt}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" style={{ color: vertical.color }} aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-[#0B1B3F]">
                  How We Validate Leads
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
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
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" style={{ color: vertical.color }} aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-[#0B1B3F]">Who It&apos;s For</h3>
              </div>
              <ul className="mt-4 space-y-3">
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
          </Reveal>
        </div>

        {/* Compliance Notes */}
        <Reveal delay={0.12} className="mt-8">
          <div
            className="rounded-2xl border p-7"
            style={{
              backgroundColor: hexToRgba(vertical.color, 0.06),
              borderColor: hexToRgba(vertical.color, 0.25),
            }}
          >
            <h3 className="font-heading text-lg font-bold text-[#0B1B3F]">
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
        </Reveal>
      </Section>

      {/* 4 Vertical-Specific FAQs (FAQPage JSON-LD) */}
      <Section variant="slate">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading eyebrow="FAQ" title={`${vertical.shortName} questions`} />
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <FAQAccordion items={vertical.faq} withJsonLd />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Related Verticals Row */}
      <Section variant="white" size="sm">
        <h2 className="font-heading text-xl font-bold text-[#0B1B3F]">Related Verticals</h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {otherVerticals.map((other) => (
            <Link
              key={other.slug}
              href={`/verticals/${other.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-sm font-semibold text-[#0B1B3F] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF]"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: other.color }}
                aria-hidden="true"
              />
              {other.name}
            </Link>
          ))}
        </div>
      </Section>

      {/* CTA Band preselecting this vertical */}
      <CTABand
        title={`Get ${vertical.name} Leads`}
        subtitle="Share your target US states, qualifying filters, and daily caps—our team responds with a structured plan."
        primaryButton={{
          label: `Get ${vertical.shortName} Leads`,
          href: `/advertisers?vertical=${vertical.slug}#inquiry`,
        }}
        secondaryButton={{
          label: "Become a Publisher",
          href: "/publishers",
        }}
      />
    </>
  );
}
