import type { Metadata } from "next";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import { getSiteContent } from "@/lib/content";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function GoLayout({ children }: { children: React.ReactNode }) {
  const site = getSiteContent();
  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#475569]">
      {/* Slim Navy Top Bar — logo-full.png + Secure Trust Strip (No main nav) */}
      <header className="border-b border-white/10 bg-[#06142E]">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <Link href="/" className="inline-flex shrink-0 items-center" aria-label={site.brandName}>
            <img
              src={site.logo}
              alt={site.logoAlt}
              className="logo-fade-in h-8 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-200">
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <ShieldCheck className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
              US Comparison Flow
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              Secure SSL Form
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1">{children}</div>

      {/* Simple Footer With Legal Links */}
      <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-[#64748B] sm:flex-row sm:text-left">
          <p>© {year} {site.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#0B1F3A]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#0B1F3A]">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#0B1F3A]">
              Cookie Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
