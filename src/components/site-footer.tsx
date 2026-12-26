import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Globe, Instagram, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { FooterWordmark } from "@/components/footer-wordmark";
import { LedDivider } from "@/components/led-divider";
import type { SiteContent } from "@/lib/schemas";
import { isTodoValue } from "@/lib/utils";

function SocialIcon({ platform }: { platform?: string }) {
  switch (platform) {
    case "linkedin":
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    case "instagram":
      return <Instagram className="h-4 w-4" aria-hidden="true" />;
    case "facebook":
      return <Facebook className="h-4 w-4" aria-hidden="true" />;
    case "whatsapp":
      return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Globe className="h-4 w-4" aria-hidden="true" />;
  }
}

export function SiteFooter({ site }: { site: SiteContent }) {
  const currentYear = new Date().getFullYear();
  const copyright = site.footer.copyrightTemplate.replace("{year}", String(currentYear));
  const whatsappConfigured =
    site.contact.whatsapp.trim().length > 0 && !isTodoValue(site.contact.whatsapp);
  const whatsappHref = whatsappConfigured
    ? `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`
    : "";

  const validSocials = site.social.filter((item) => {
    const href = item.href.trim();
    if (!href || isTodoValue(href)) return false;
    if (item.platform === "whatsapp" && !whatsappConfigured) return false;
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
    <footer className="relative overflow-hidden bg-[#0E0E10] text-[#B9B3AC]">
      <LedDivider />
      <div
        className="footer-glow-primary pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="footer-glow-secondary pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="footer-grid-moving pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand + tagline + socials + QR */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center">
              <img
                src="/media/logo-full-orange.png"
                alt={site.logoAlt}
                className="logo-fade-in h-11 w-auto object-contain"
              />
            </Link>
            <p className="mt-3 text-sm leading-6 text-[#B9B3AC]">{site.tagline}</p>

            {validSocials.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {validSocials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow ${site.brandName} on ${item.label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/55 bg-transparent text-white transition-colors hover:border-[#F07A1A] hover:bg-[#F07A1A] hover:text-white"
                  >
                    <SocialIcon platform={item.platform} />
                  </a>
                ))}
              </div>
            )}

            {site.instagramQr && qrExists && (
              <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#232326] bg-[#17171A] p-2.5">
                <Image
                  src={site.instagramQr.src}
                  alt={site.instagramQr.alt}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-lg bg-white object-cover p-0.5"
                />
                <p className="max-w-[120px] text-xs font-medium leading-snug text-[#B9B3AC]">
                  {site.instagramQr.caption}
                </p>
              </div>
            )}
          </div>

          {/* Columns 2-5: Company, Solutions, Verticals, More Verticals */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-9">
            {site.footer.columns.map((column) => (
              <div key={column.heading}>
                <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#B9B3AC] transition-colors hover:text-[#F7A23B]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact bar */}
          <div className="lg:col-span-12 flex flex-wrap items-center gap-4 border-t border-[#232326] pt-6">
            <a
              href={`mailto:${site.contact.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#232326] bg-[#17171A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#F07A1A] hover:bg-[#232326]"
            >
              <Mail className="h-4 w-4 text-[#F07A1A]" aria-hidden="true" />
              {site.contact.email}
            </a>

            {whatsappConfigured && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F07A1A]/40 bg-[#F07A1A]/15 px-4 py-2 text-sm font-semibold text-[#FDE6D0] transition-colors hover:bg-[#F07A1A]/25"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#B9B3AC] sm:ml-auto">
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F07A1A]" aria-hidden="true" />
                <span>{site.contact.address}</span>
              </p>
              {site.contact.operations && (
                <p className="flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-[#F07A1A]" aria-hidden="true" />
                  <span>{site.contact.operations}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        <FooterWordmark text={site.brandName} />

        <div className="mt-8 border-t border-[#232326] pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-xs text-[#B9B3AC]">{copyright}</p>
            <div className="flex flex-wrap gap-5">
              {site.footer.legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-[#B9B3AC] transition-colors hover:text-[#F7A23B]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <p className="mt-4 text-xs text-[#8A837C]">{site.footer.complianceNote}</p>
        </div>
      </div>
    </footer>
  );
}
