import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getSiteContent } from "@/lib/content";

const QUICK_LINKS = [
  { label: "Advertisers", href: "/advertisers" },
  { label: "Publishers", href: "/publishers" },
  { label: "Services", href: "/services" },
  { label: "All Verticals", href: "/verticals" },
  { label: "Quality & Compliance", href: "/quality-compliance" },
];

export default function NotFound() {
  const site = getSiteContent();
  const nf = site.ui.notFound;

  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#F8FAFC] px-4 py-24">
      <div className="mx-auto max-w-xl text-center">
        <Badge variant="default" className="mb-4">
          {nf.eyebrow} • 404
        </Badge>
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#0B1B3F] sm:text-5xl">
          {nf.title}
        </h1>
        <p className="mt-4 text-base leading-7 text-[#475569]">{nf.description}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="amber" size="lg">
            <Link href={nf.primaryButton.href}>
              {nf.primaryButton.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={nf.secondaryButton.href}>{nf.secondaryButton.label}</Link>
          </Button>
        </div>

        <div className="mt-10 border-t border-[#E2E8F0] pt-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
            Key Pages
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-semibold text-[#0B1B3F] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
