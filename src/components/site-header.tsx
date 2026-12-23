"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import type { SiteContent } from "@/lib/schemas";
import { cn, hexToRgba } from "@/lib/utils";

const VERTICAL_THUMBS: Record<string, string> = {
  "auto-insurance": "/media/vertical-auto-insurance.jpg",
  "home-insurance": "/media/vertical-home-insurance.jpg",
  education: "/media/vertical-education.jpg",
  loans: "/media/vertical-loans.jpg",
  "debt-relief": "/media/vertical-debt-relief.jpg",
  sweepstakes: "/media/brand-dashboard.jpg",
  gaming: "/media/vertical-gaming.jpg",
  "app-installs": "/media/vertical-app-installs.jpg",
};

export function SiteHeader({ site }: { site: SiteContent }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [megaOpen, setMegaOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const megaRef = React.useRef<HTMLDivElement>(null);

  const verticals = site.verticalsSummary ?? [];

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-200",
        scrolled
          ? "border-b border-[#E2E8F0] bg-white/88 shadow-[0_6px_24px_-12px_rgba(11,27,63,0.12)] backdrop-blur-md"
          : "border-b border-[#E2E8F0]/70 bg-white/95 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center focus-visible:outline-none"
          aria-label={site.brandName}
        >
          <Logo
            variant="dark"
            useSvgLogo={site.useSvgLogo}
            logoSrc={site.logo}
            logoLightSrc={site.logoLight}
            alt={site.logoAlt}
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {site.nav.items.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            if (item.href === "/verticals" && verticals.length > 0) {
              return (
                <div
                  key={item.href}
                  ref={megaRef}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <Link
                    href="/verticals"
                    aria-expanded={megaOpen}
                    onFocus={() => setMegaOpen(true)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive || megaOpen
                        ? "bg-[#EFF6FF] text-[#2563EB]"
                        : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1B3F]"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        megaOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </Link>

                  {megaOpen && (
                    <div className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-3">
                      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_24px_48px_-16px_rgba(11,27,63,0.18)]">
                        <div className="mb-3 flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                          <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#64748B]">
                            All {verticals.length} US Verticals
                          </span>
                          <Link
                            href="/verticals"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                          >
                            View all verticals
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          {verticals.map((v) => {
                            const thumb = VERTICAL_THUMBS[v.slug] ?? "/media/brand-home-hero.jpg";
                            return (
                              <Link
                                key={v.slug}
                                href={`/verticals/${v.slug}`}
                                className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#F8FAFC]"
                              >
                                <span
                                  className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border"
                                  style={{ borderColor: hexToRgba(v.color, 0.35) }}
                                >
                                  <Image
                                    src={thumb}
                                    alt={v.name}
                                    fill
                                    sizes="48px"
                                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                                  />
                                  <span
                                    aria-hidden="true"
                                    className="absolute inset-0"
                                    style={{
                                      background: `linear-gradient(135deg, ${hexToRgba(v.color, 0.25)} 0%, rgba(11,27,63,0.35) 100%)`,
                                    }}
                                  />
                                </span>
                                <span className="min-w-0">
                                  <span className="flex items-center gap-2 font-heading text-sm font-bold text-[#0B1B3F] group-hover:text-[#2563EB]">
                                    <span
                                      className="h-2 w-2 shrink-0 rounded-full"
                                      style={{ backgroundColor: v.color }}
                                      aria-hidden="true"
                                    />
                                    <span className="truncate">{v.name}</span>
                                  </span>
                                  <span className="mt-0.5 line-clamp-1 block text-xs leading-snug text-[#64748B]">
                                    {v.shortDescription}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#EFF6FF] text-[#2563EB]"
                    : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1B3F]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 xl:flex">
          <Button asChild variant="outline" size="sm">
            <Link href={site.nav.secondaryCta.href}>{site.nav.secondaryCta.label}</Link>
          </Button>
          <Button asChild variant="amber" size="sm">
            <Link href={site.nav.primaryCta.href}>{site.nav.primaryCta.label}</Link>
          </Button>
        </div>

        <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              aria-label={site.nav.mobileMenuLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] text-[#0B1B3F] transition-colors hover:bg-[#F8FAFC] xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-[#0B1B3F]/40 backdrop-blur-sm xl:hidden" />
            <Dialog.Content className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-sm flex-col bg-white p-6 shadow-2xl xl:hidden">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <Dialog.Title className="flex items-center">
                  <Logo
                    variant="dark"
                    size="sm"
                    useSvgLogo={site.useSvgLogo}
                    logoSrc={site.logo}
                    logoLightSrc={site.logoLight}
                    alt={site.logoAlt}
                  />
                </Dialog.Title>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label={site.nav.mobileMenuCloseLabel}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0B1B3F] hover:bg-[#F8FAFC]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              <div className="mt-4 flex-1 overflow-y-auto">
                <nav aria-label="Mobile" className="flex flex-col gap-1">
                  {site.nav.items.map((item) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname === item.href || pathname.startsWith(`${item.href}/`);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                          isActive
                            ? "bg-[#EFF6FF] text-[#2563EB]"
                            : "text-[#0B1B3F] hover:bg-[#F8FAFC]"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                {verticals.length > 0 && (
                  <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                    <p className="px-4 text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      Verticals
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-1">
                      {verticals.map((v) => (
                        <Link
                          key={v.slug}
                          href={`/verticals/${v.slug}`}
                          className="flex items-center gap-2.5 rounded-lg px-4 py-2 text-sm text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B1B3F]"
                        >
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: v.color }}
                            aria-hidden="true"
                          />
                          <span>{v.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-4">
                <Button asChild variant="amber" size="lg" className="w-full">
                  <Link href={site.nav.primaryCta.href}>{site.nav.primaryCta.label}</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full">
                  <Link href={site.nav.secondaryCta.href}>{site.nav.secondaryCta.label}</Link>
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
