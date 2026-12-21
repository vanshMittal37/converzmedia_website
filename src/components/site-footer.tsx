import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { FooterWordmark } from "@/components/footer-wordmark";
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
      return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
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
    return href.length > 0 && !isTodoValue(href) && (href.startsWith("https://") || href.startsWith("http://"));
  });

  return (
    <footer className="relative overflow-hidden bg-[#0B1B3F] text-slate-300">
      {/* Lightweight CSS-only animated glow & moving grid */}
      <div
        className="footer-glow-primary pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="footer-glow-secondary pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="footer-grid-moving pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient font-heading text-sm font-extrabold text-white">
                CM
              </span>
              <span className="font-heading text-xl font-extrabold tracking-tight text-white">
                Converz<span className="text-[#38BDF8]">Media</span>
              </span>
            </Link>
            <p className="mt-4 text-sm font-semibold tracking-wide text-[#38BDF8]">
              {site.tagline}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-300">{site.footer.summary}</p>
          </div>

          {/* Columns 2, 3, 4: Company, Verticals, Partners */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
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
                        className="text-sm text-slate-300 transition-colors hover:text-[#38BDF8]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Column 5: Contact & Socials */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              Contact
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${site.contact.email}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#38BDF8] hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                {site.contact.email}
              </a>

              {whatsappConfigured && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-2.5 text-sm font-semibold text-[#6EE7B7] transition-colors hover:bg-[#10B981]/20"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Us
                </a>
              )}
            </div>

            {validSocials.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {validSocials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 hover:text-white"
                  >
                    <SocialIcon platform={item.platform} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <FooterWordmark text={site.brandName} />

        <div className="mt-8 border-t border-white/10 pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-400">{copyright}</p>
            <div className="flex flex-wrap gap-5">
              {site.footer.legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-slate-300 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-400">{site.footer.complianceNote}</p>
        </div>
      </div>
    </footer>
  );
}
