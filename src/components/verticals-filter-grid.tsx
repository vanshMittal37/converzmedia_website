"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getIcon } from "@/lib/icons";
import type { VerticalContent } from "@/lib/schemas";

const VERTICAL_MEDIA: Record<string, string> = {
  "auto-insurance": "/media/vertical-auto-insurance.webp",
  "home-insurance": "/media/vertical-home-insurance.webp",
  loans: "/media/vertical-loans.webp",
  "debt-relief": "/media/vertical-debt-relief.webp",
  education: "/media/vertical-education.webp",
  sweepstakes: "/media/vertical-sweepstakes.webp",
  gaming: "/media/vertical-gaming.webp",
  "app-installs": "/media/vertical-app-installs.webp",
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
      {/* PRIMARY VERTICALS — 2x2 dark image cards matching Home */}
      <div>
        <div className="mb-8">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DB6410]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
            Core US CPL Verticals
          </p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#17171A] sm:text-4xl">
            Primary Verticals
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[#5B5650]">
            Our core US Cost Per Lead (CPL) programs—built for high-intent insurance, lending, and debt relief demand.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {primary.map((vertical, idx) => {
            const Icon = getIcon(vertical.icon);
            const img = VERTICAL_MEDIA[vertical.slug] ?? "/media/vertical-auto-insurance.webp";
            return (
              <motion.div
                key={vertical.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/verticals/${vertical.slug}`}
                  className="group relative flex min-h-[300px] h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#232326] bg-[#17171A] p-7 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_24px_48px_-16px_rgba(240,122,26,0.3)] sm:p-8"
                >
                  <Image
                    src={img}
                    alt={vertical.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/94 via-[#0E0E10]/52 to-[#0E0E10]/20"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-[#F07A1A]/25 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F07A1A]/20 text-[#F7A23B] backdrop-blur-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#F07A1A] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      Core • {vertical.model}
                    </span>
                  </div>

                  <div className="relative z-10 mt-10">
                    <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                      {vertical.name}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-[#B9B3AC]">
                      {vertical.cardSummary}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F7A23B] transition-transform duration-200 group-hover:translate-x-1">
                        {exploreLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#0E0E10]/60 text-white transition-colors group-hover:border-[#F07A1A] group-hover:bg-[#F07A1A]">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ADDITIONAL VERTICALS — compact white cards */}
      {additional.length > 0 && (
        <div>
          <div className="mb-6">
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DB6410]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
              Expanded Reach
            </p>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#17171A] sm:text-3xl">
              Additional Verticals
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#5B5650]">
              Expanded consumer acquisition programs and secondary CPI mobile app install campaigns.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {additional.map((vertical, idx) => {
              const Icon = getIcon(vertical.icon);
              const img = VERTICAL_MEDIA[vertical.slug] ?? "/media/vertical-education.webp";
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
                    className="group relative flex h-[210px] flex-col justify-end overflow-hidden rounded-[22px] border border-[#232326] bg-[#17171A] p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_20px_38px_-16px_rgba(240,122,26,0.3)]"
                  >
                    <Image
                      src={img}
                      alt={vertical.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/94 via-[#0E0E10]/40 to-transparent"
                    />
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F07A1A]/20 text-[#F7A23B] backdrop-blur-sm">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="truncate font-heading text-base font-bold text-white">
                          {vertical.name}
                        </h3>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#0E0E10]/60 text-white transition-colors group-hover:border-[#F07A1A] group-hover:bg-[#F07A1A]">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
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
