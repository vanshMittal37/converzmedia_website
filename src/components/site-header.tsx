"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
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
        "sticky top-0 z-50 bg-[#06142E] transition-shadow duration-200",
        scrolled
          ? "border-b border-white/10 shadow-[0_10px_30px_-10px_rgba(6,20,46,0.65)]"
          : "border-b border-white/10"
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center focus-visible:outline-none"
          aria-label={site.brandName}
        >
          <img
            src={site.logo}
            alt={site.logoAlt}
            className="logo-fade-in h-8 w-auto object-contain md:h-10"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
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
                      "group relative inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-white transition-colors hover:text-[#06B6D4]",
                      (isActive || megaOpen) && "text-[#06B6D4]"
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
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 bottom-0 h-[2px] origin-left rounded-full bg-[#0EA5A9] transition-transform duration-200",
                        isActive || megaOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </Link>

                  {megaOpen && (
                    <div className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-3">
                      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_24px_48px_-16px_rgba(6,20,46,0.35)]">
                        <div className="mb-3 flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                          <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#64748B]">
                            All {verticals.length} US Verticals
                          </span>
                          <Link
                            href="/verticals"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A7E82] hover:text-[#08696D]"
                          >
                            View all verticals
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                          {/* Primary Column */}
                          <div>
                            <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-[#0A7E82]">
                              Primary
                            </p>
                            <div className="space-y-1.5">
                              {verticals
                                .filter((v) => v.tier === "primary")
                                .map((v) => {
                                  const thumb = VERTICAL_THUMBS[v.slug] ?? "/media/brand-home-hero.jpg";
                                  return (
                                    <Link
                                      key={v.slug}
                                      href={`/verticals/${v.slug}`}
                                      className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#ECFEFF]"
                                    >
                                      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[#E2E8F0]">
                                        <Image
                                          src={thumb}
                                          alt={v.name}
                                          fill
                                          sizes="44px"
                                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                                        />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block truncate font-heading text-sm font-bold text-[#0B1F3A] group-hover:text-[#0A7E82]">
                                          {v.name}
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

                          {/* Additional Column */}
                          <div className="border-l border-[#E2E8F0] pl-5">
                            <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                              Additional
                            </p>
                            <div className="space-y-1.5">
                              {verticals
                                .filter((v) => v.tier !== "primary")
                                .map((v) => {
                                  const thumb = VERTICAL_THUMBS[v.slug] ?? "/media/brand-home-hero.jpg";
                                  return (
                                    <Link
                                      key={v.slug}
                                      href={`/verticals/${v.slug}`}
                                      className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#F8FAFC]"
                                    >
                                      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[#E2E8F0]">
                                        <Image
                                          src={thumb}
                                          alt={v.name}
                                          fill
                                          sizes="44px"
                                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                                        />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block truncate font-heading text-sm font-bold text-[#0B1F3A] group-hover:text-[#0A7E82]">
                                          {v.name}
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
                  "group relative px-3 py-2 text-sm font-medium text-white transition-colors hover:text-[#06B6D4]",
                  isActive && "text-[#06B6D4]"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 bottom-0 h-[2px] origin-left rounded-full bg-[#0EA5A9] transition-transform duration-200",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 xl:flex">
          <Link
            href={site.nav.secondaryCta.href}
            className="text-sm font-medium text-white underline-offset-4 transition-colors hover:text-[#06B6D4] hover:underline"
          >
            {site.nav.secondaryCta.label}
          </Link>
          <Button
            asChild
            size="sm"
            className="rounded-full border-0 bg-[#0A7E82] px-5 text-white hover:bg-[#08696D]"
          >
            <Link href={site.nav.primaryCta.href}>
              {site.nav.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              aria-label={site.nav.mobileMenuLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 text-white transition-colors hover:border-[#0EA5A9] hover:bg-white/10 xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-[#06142E]/70 backdrop-blur-sm xl:hidden" />
            <Dialog.Content className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-sm flex-col bg-[#06142E] p-6 text-white shadow-2xl xl:hidden">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <Dialog.Title className="flex items-center">
                  <img
                    src={site.logo}
                    alt={site.logoAlt}
                    className="logo-fade-in h-8 w-auto object-contain"
                  />
                </Dialog.Title>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label={site.nav.mobileMenuCloseLabel}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white hover:border-[#0EA5A9] hover:bg-white/10"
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
                            ? "border-l-2 border-[#0EA5A9] bg-white/10 text-[#06B6D4]"
                            : "text-white hover:bg-white/8 hover:text-[#06B6D4]"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                {verticals.length > 0 && (
                  <div className="mt-5 border-t border-white/15 pt-4">
                    <p className="px-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Verticals
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-1">
                      {verticals.map((v) => (
                        <Link
                          key={v.slug}
                          href={`/verticals/${v.slug}`}
                          className="flex items-center gap-2.5 rounded-lg px-4 py-2 text-sm text-slate-200 hover:bg-white/8 hover:text-[#06B6D4]"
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

              <div className="mt-4 flex flex-col gap-3 border-t border-white/15 pt-4">
                <Button
                  asChild
                  size="lg"
                  className="w-full border-0 bg-[#0A7E82] text-white hover:bg-[#08696D]"
                >
                  <Link href={site.nav.primaryCta.href}>{site.nav.primaryCta.label}</Link>
                </Button>
                <Link
                  href={site.nav.secondaryCta.href}
                  className="py-2 text-center text-sm font-semibold text-white underline-offset-4 transition-colors hover:text-[#06B6D4] hover:underline"
                >
                  {site.nav.secondaryCta.label}
                </Link>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
