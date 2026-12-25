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
      {/* PRIMARY VERTICALS — 2x2 large image cards, unified white card style */}
      <div>
        <div className="mb-8">
          <span className="inline-flex rounded-full bg-[#DCE9FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
            Main Focus
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0A1F44] sm:text-4xl">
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
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/verticals/${vertical.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(7,22,51,0.04),0_8px_24px_-12px_rgba(7,22,51,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0B63F6] hover:shadow-[0_20px_40px_-16px_rgba(11,99,246,0.22)]"
                >
                  {/* Crisp image header */}
                  <div className="relative h-56 w-full overflow-hidden bg-[#EEF4FF] sm:h-64">
                    <Image
                      src={img}
                      alt={vertical.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#071633]/55 via-transparent to-transparent"
                    />
                    <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6] shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="absolute right-5 top-5 rounded-full bg-[#0B63F6] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                      Primary • {vertical.model}
                    </span>
                  </div>

                  {/* White card body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-heading text-2xl font-extrabold text-[#0A1F44] transition-colors group-hover:text-[#0B63F6]">
                      {vertical.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-[#475569]">
                      {vertical.cardSummary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {vertical.leadTypes.slice(0, 3).map((lt) => (
                        <span
                          key={lt}
                          className="rounded-full border border-[#DCE9FF] bg-[#EEF4FF] px-3 py-1 text-xs font-medium text-[#0A1F44]"
                        >
                          {lt}
                        </span>
                      ))}
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0B63F6] transition-transform duration-200 group-hover:translate-x-1">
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

      {/* ADDITIONAL VERTICALS — compact white cards */}
      {additional.length > 0 && (
        <div>
          <div className="mb-6">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#0A1F44]">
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
                    className="group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#0B63F6] hover:shadow-[0_18px_36px_-16px_rgba(11,99,246,0.2)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#DCE9FF] px-2.5 py-0.5 text-[11px] font-bold text-[#0A1F44]">
                        {vertical.model}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-[#0A1F44] transition-colors group-hover:text-[#0B63F6]">
                      {vertical.name}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-6 text-[#475569]">
                      {vertical.cardSummary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0B63F6] group-hover:underline">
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
