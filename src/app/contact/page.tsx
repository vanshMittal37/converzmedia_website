import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import { Facebook, Globe, Instagram, Linkedin, MapPin } from "lucide-react";
import { DarkPageHero } from "@/components/dark-page-hero";
import { Button } from "@/components/ui/button";
import { PageTheme } from "@/components/page-theme";
import { ContactForm } from "@/components/contact-form";
import {
  ContactEnvelopeIcon,
  ContactSocialPop,
  ContactTypingBubbleIcon,
  TileEntrance,
} from "@/components/motion/tiles";
import { CTABand, FAQAccordion, Section, SectionHeading } from "@/components/sections";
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
    <PageTheme theme="contact">
      {/* 1. HOME-STYLE INK-950 HERO */}
      <DarkPageHero
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/contact" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="Talk"
        subtitle={page.hero.subtitle}
        imageSrc="/media/about-hero.webp"
        imageAlt="Modern Converz Media reception with glowing orange logo sign"
      />

      {/* 2. CREAM-50: Contact Channel Cards */}
      <Section variant="white">
        <div className={`grid gap-6 ${whatsappConfigured ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          <TileEntrance variant="E5" index={0} stagger={0.1}>
            <div className="flex h-full flex-col rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_18px_36px_-16px_rgba(240,122,26,0.22)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                <ContactEnvelopeIcon />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-[#17171A]">
                {page.cards.emailTitle}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-[#5B5650]">
                {page.directInfo.responseNote}
              </p>
              <div className="mt-5">
                <Button asChild variant="primary" size="sm" className="w-full">
                  <a href={`mailto:${site.contact.email}`}>{page.cards.emailButton}</a>
                </Button>
              </div>
            </div>
          </TileEntrance>

          {whatsappConfigured && (
            <TileEntrance variant="E5" index={1} stagger={0.1}>
              <div className="flex h-full flex-col rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_18px_36px_-16px_rgba(240,122,26,0.22)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                  <ContactTypingBubbleIcon />
                </div>
                <h2 className="mt-5 font-heading text-xl font-bold text-[#17171A]">
                  {page.cards.whatsappTitle}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#5B5650]">
                  {site.contact.whatsapp}
                </p>
                <div className="mt-5">
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                      {page.cards.whatsappButton}
                    </a>
                  </Button>
                </div>
              </div>
            </TileEntrance>
          )}

          <TileEntrance variant="E5" index={whatsappConfigured ? 2 : 1} stagger={0.1}>
            <div className="flex h-full flex-col rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_18px_36px_-16px_rgba(240,122,26,0.22)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                <ContactTypingBubbleIcon />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-[#17171A]">
                {page.cards.socialsTitle}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-[#5B5650]">
                {page.cards.socialsSubtitle}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {validSocials.map((s, sIdx) => (
                  <ContactSocialPop key={s.label} index={sIdx}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow ${site.brandName} on ${s.label}`}
                      className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#EFE4D8] bg-[#FBF6F0] px-3 text-xs font-semibold text-[#17171A] transition-colors hover:border-[#F07A1A] hover:bg-[#FDE6D0] hover:text-[#17171A]"
                    >
                      <SocialGlyph platform={s.platform} />
                      <span>{s.label}</span>
                    </a>
                  </ContactSocialPop>
                ))}
              </div>
            </div>
          </TileEntrance>
        </div>
      </Section>

      {/* 3. CREAM-100: White Form Card + Dark Direct Info Card (#contact-form) */}
      <Section id="contact-form" variant="slate" className="scroll-mt-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#EFE4D8] bg-white p-6 shadow-[0_20px_48px_-20px_rgba(14,14,16,0.12)] sm:p-10">
              <ContactForm
                content={page.form}
                defaultType={defaultType}
                turnstileSiteKey={turnstileSiteKey}
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="relative overflow-hidden rounded-[24px] border border-[#232326] bg-[#17171A] p-8 text-white shadow-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full opacity-35 blur-[80px]"
                style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
              />
              <div className="relative">
                <p className="mb-2 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F7A23B]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                  Direct Contact
                </p>
                <h2 className="font-heading text-2xl font-bold text-white">
                  {page.directInfo.heading}
                </h2>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F07A1A]/15 text-[#F7A23B]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B9B3AC]">
                        {page.office.addressLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {site.contact.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F07A1A]/15 text-[#F7A23B]">
                      <Globe className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B9B3AC]">
                        {page.office.hoursLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {site.contact.operations ?? page.office.hoursValue}
                      </p>
                    </div>
                  </div>
                </div>

                {site.instagramQr && qrExists && (
                  <div className="mt-7 flex items-center gap-4 rounded-2xl border border-[#232326] bg-[#0E0E10]/70 p-4">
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
                      <p className="mt-0.5 text-xs text-[#B9B3AC]">@converzmedia</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. CREAM-50: FAQ */}
      <Section variant="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={page.faq.items} withJsonLd defaultOpenFirst />
          </div>
        </div>
      </Section>

      {/* 5. DARK INK-950 CTA BAND */}
      <CTABand
        title="Ready to Scale with Quality Leads?"
        highlight="Quality Leads?"
        subtitle="Tell us your target US vertical, states, and lead filters. Our team will reply with a focused CPL campaign plan."
        primaryButton={{ label: "Get Quality Leads", href: "/advertisers#inquiry" }}
        secondaryButton={{ label: "Become a Publisher", href: "/publishers" }}
      />
    </PageTheme>
  );
}
