"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getIcon } from "@/lib/icons";
import type { VerticalContent } from "@/lib/schemas";

const VERTICAL_MEDIA: Record<string, string> = {
  "auto-insurance": "/media/vertical-auto-insurance.jpg",
  "home-insurance": "/media/vertical-home-insurance.jpg",
  loans: "/media/vertical-loans.jpg",
  "debt-relief": "/media/vertical-debt-relief.jpg",
  education: "/media/vertical-education.jpg",
  sweepstakes: "/media/brand-dashboard.jpg",
  gaming: "/media/vertical-gaming.jpg",
  "app-installs": "/media/vertical-app-installs.jpg",
};

export function VerticalsFilterGrid({
  verticals,
  exploreLabel,
}: {
  verticals: VerticalContent[];
  exploreLabel: string;
}) {
  const primary = verticals.filter((v) => v.tier === "primary");
  const additional = verticals.filter((v) => v.tier !== "primary");

  return (
    <div className="space-y-16">
      {/* PRIMARY VERTICALS */}
      <div>
        <div className="mb-8">
          <span className="inline-flex rounded-full border border-[#0EA5A9]/30 bg-[#ECFEFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0A7E82]">
            Main Focus
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Primary Verticals
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[#475569]">
            Our core US Cost Per Lead (CPL) programs—built for high-intent insurance, lending, and debt relief demand.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {primary.map((vertical, idx) => {
            const Icon = getIcon(vertical.icon);
            const img = VERTICAL_MEDIA[vertical.slug] ?? "/media/brand-home-hero.jpg";
            return (
              <motion.div
                key={vertical.slug}
                initial={{ opacity: 0, scale: 0.94, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/verticals/${vertical.slug}`}
                  className="tile-h5-zoom group relative flex min-h-[360px] h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] p-7 shadow-md transition-transform duration-300 hover:-translate-y-1 sm:p-8"
                >
                  <Image
                    src={img}
                    alt={vertical.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="tile-h5-img object-cover transition-transform duration-700"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(6,20,46,0.5) 0%, rgba(6,20,46,0.88) 70%, rgba(6,20,46,0.95) 100%)",
                    }}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-[#67E8F9] backdrop-blur-sm">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#0EA5A9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#06142E]">
                      Primary • {vertical.model}
                    </span>
                  </div>

                  <div className="relative z-10 mt-10">
                    <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                      {vertical.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-200">{vertical.cardSummary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {vertical.leadTypes.slice(0, 3).map((lt) => (
                        <span
                          key={lt}
                          className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-slate-100 backdrop-blur-sm"
                        >
                          {lt}
                        </span>
                      ))}
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#67E8F9] transition-transform duration-200 group-hover:translate-x-1">
                      {exploreLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ADDITIONAL VERTICALS */}
      {additional.length > 0 && (
        <div>
          <div className="mb-6">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#0B1F3A]">
              Additional Verticals
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#475569]">
              Expanded consumer acquisition programs and secondary CPI mobile app install campaigns.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {additional.map((vertical, idx) => {
              const Icon = getIcon(vertical.icon);
              return (
                <motion.div
                  key={vertical.slug}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                >
                  <Link
                    href={`/verticals/${vertical.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#0EA5A9]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0A7E82]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-bold text-[#475569] border border-[#E2E8F0]">
                        {vertical.model}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1F3A] group-hover:text-[#0A7E82]">
                      {vertical.name}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-6 text-[#475569]">
                      {vertical.cardSummary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0A7E82] group-hover:underline">
                      {exploreLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
