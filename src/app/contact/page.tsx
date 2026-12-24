import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import { Facebook, Globe, Instagram, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GeometricHero } from "@/components/geometric-hero";
import { Button } from "@/components/ui/button";
import { PageTheme } from "@/components/page-theme";
import { ContactForm } from "@/components/contact-form";
import {
  FloatingGlassCard,
  GradientBlobs,
  ParallaxImage,
  RevealText,
  TiltCard,
} from "@/components/motion/index";
import {
  ContactEnvelopeIcon,
  ContactSocialPop,
  ContactTypingBubbleIcon,
  TileEntrance,
} from "@/components/motion/tiles";
import { FAQAccordion, Section, SectionHeading } from "@/components/sections";
import { getContactPageContent, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { isTodoValue } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const page = getContactPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/contact",
    ogImage: page.seo.ogImage,
  });
}

type InquiryType = "advertiser" | "publisher" | "compliance" | "general";

function normalizeInquiryType(value: string | string[] | undefined): InquiryType {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "publisher" || raw === "compliance" || raw === "general") {
    return raw;
  }
  return "advertiser";
}

function SocialGlyph({ platform }: { platform?: string }) {
  switch (platform) {
    case "linkedin":
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    case "instagram":
      return <Instagram className="h-4 w-4" aria-hidden="true" />;
    case "facebook":
      return <Facebook className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Globe className="h-4 w-4" aria-hidden="true" />;
  }
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedParams = await searchParams;
  const defaultType = normalizeInquiryType(resolvedParams.type);
  const site = getSiteContent();
  const page = getContactPageContent();
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || undefined;

  const whatsappConfigured =
    site.contact.whatsapp.trim().length > 0 && !isTodoValue(site.contact.whatsapp);
  const whatsappHref = whatsappConfigured
    ? `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`
    : "";

  const validSocials = site.social.filter((s) => {
    const href = s.href.trim();
    if (!href || isTodoValue(href)) return false;
    if (s.platform === "whatsapp" && !whatsappConfigured) return false;
    return href.startsWith("https://") || href.startsWith("http://");
  });

  const qrExists = site.instagramQr
    ? fs.existsSync(
        path.join(process.cwd(), "public", site.instagramQr.src.replace(/^\//, ""))
      ) ||
      fs.existsSync(
        path.join(process.cwd(), "content", site.instagramQr.src.replace(/^\//, ""))
      )
    : false;

  return (
    <PageTheme theme={page.theme ?? "contact"}>
      {/* 1. CLEAN PILL-SPLIT GEOMETRIC HERO (Zero color blur) */}
      <GeometricHero
        variant="pill-split"
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/contact" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="Talk"
        subtitle={page.hero.subtitle}
        imageSrc="/media/brand-reception.jpg"
        imageAlt="Modern Converz Media office reception"
        chips={[
          { label: site.contact.email, sublabel: "Partnerships inbox" },
          { label: site.contact.address, sublabel: "India & International" },
        ]}
      />

      {/* 2. CONTACT CARDS */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className={`grid gap-6 ${whatsappConfigured ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            <TileEntrance variant="E5" index={0} stagger={0.12}>
              <TiltCard className="flex h-full flex-col rounded-2xl border border-[#BAE6FD] bg-white p-7 shadow-[0_24px_48px_-18px_rgba(14,165,233,0.28)]">
                <div className="theme-gradient-bg flex h-11 w-11 items-center justify-center rounded-xl text-white">
                  <ContactEnvelopeIcon />
                </div>
                <h2 className="mt-5 font-heading text-xl font-bold text-[#0B1F3A]">
                  {page.cards.emailTitle}
                </h2>
                <p className="mt-2 flex-1 text-sm text-[#475569]">{page.directInfo.responseNote}</p>
                <div className="mt-5">
                  <Button asChild variant="primary" size="sm" className="w-full">
                    <a href={`mailto:${site.contact.email}`}>{page.cards.emailButton}</a>
                  </Button>
                </div>
              </TiltCard>
            </TileEntrance>

            {whatsappConfigured && (
              <TileEntrance variant="E5" index={1} stagger={0.12}>
                <TiltCard className="flex h-full flex-col rounded-2xl border border-[#CCFBF1] bg-white p-7 shadow-[0_24px_48px_-18px_rgba(14,165,169,0.24)]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0EA5A9] text-white">
                    <ContactTypingBubbleIcon />
                  </div>
                  <h2 className="mt-5 font-heading text-xl font-bold text-[#0B1F3A]">
                    {page.cards.whatsappTitle}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-[#475569]">{site.contact.whatsapp}</p>
                  <div className="mt-5">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full border-[#0EA5A9] text-[#0A7E82] hover:bg-[#ECFEFF]"
                    >
                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                        {page.cards.whatsappButton}
                      </a>
                    </Button>
                  </div>
                </TiltCard>
              </TileEntrance>
            )}

            <TileEntrance variant="E5" index={whatsappConfigured ? 2 : 1} stagger={0.12}>
              <TiltCard className="flex h-full flex-col rounded-2xl border border-[#CCFBF1] bg-white p-7 shadow-[0_24px_48px_-18px_rgba(14,165,169,0.24)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0EA5A9] text-white">
                  <ContactTypingBubbleIcon />
                </div>
                <h2 className="mt-5 font-heading text-xl font-bold text-[#0B1F3A]">
                  {page.cards.socialsTitle}
                </h2>
                <p className="mt-2 flex-1 text-sm text-[#475569]">{page.cards.socialsSubtitle}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {validSocials.map((s, sIdx) => (
                    <ContactSocialPop key={s.label} index={sIdx}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow ${site.brandName} on ${s.label}`}
                        className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-[#0EA5A9] hover:text-[#0A7E82]"
                      >
                        <SocialGlyph platform={s.platform} />
                        <span>{s.label}</span>
                      </a>
                    </ContactSocialPop>
                  ))}
                </div>
              </TiltCard>
            </TileEntrance>
          </div>
        </div>
      </section>

      {/* 3. GLASS FORM CARD OVER BLURRED PHOTO (#contact-form) */}
      <section id="contact-form" className="relative scroll-mt-24 overflow-hidden py-20">
        <Image
          src="/media/brand-reception.jpg"
          alt=""
          fill
          sizes="100vw"
          className="scale-105 object-cover"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(6,20,46,0.9) 0%, rgba(14,165,233,0.72) 55%, rgba(14,165,169,0.76) 100%)",
          }}
        />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/25 bg-white/95 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
                <ContactForm
                  content={page.form}
                  defaultType={defaultType}
                  turnstileSiteKey={turnstileSiteKey}
                />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-white/25 bg-white/12 p-8 text-white backdrop-blur-xl">
                <h2 className="font-heading text-xl font-bold text-white">
                  {page.directInfo.heading}
                </h2>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#7DD3FC]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                        {page.office.addressLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {site.contact.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#7DD3FC]">
                      <Globe className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                        {page.office.hoursLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {site.contact.operations ?? page.office.hoursValue}
                      </p>
                    </div>
                  </div>
                </div>

                {site.instagramQr && qrExists && (
                  <div className="mt-7 flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-4">
                    <Image
                      src={site.instagramQr.src}
                      alt={site.instagramQr.alt}
                      width={76}
                      height={76}
                      className="h-[76px] w-[76px] rounded-xl bg-white object-cover p-1"
                    />
                    <div>
                      <p className="font-heading text-sm font-bold text-white">
                        {site.instagramQr.caption}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-200">@converzmedia</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHITE: Short FAQ */}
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
    </PageTheme>
  );
}
