"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/breadcrumbs";
import { cn } from "@/lib/utils";

export function ParallaxHero({
  eyebrow,
  title,
  subtitle,
  backgroundImage,
  backgroundAlt,
  breadcrumbs,
  primaryButton,
  secondaryButton,
  primaryVariant = "amber",
  rightSlot,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  backgroundImage: string;
  backgroundAlt?: string;
  breadcrumbs?: BreadcrumbItem[];
  primaryButton?: { label: string; href: string };
  secondaryButton?: { label: string; href: string };
  primaryVariant?: "amber" | "white" | "primary";
  rightSlot?: React.ReactNode;
  compact?: boolean;
}) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative overflow-hidden bg-[#0B1F3A]",
        compact ? "pb-20 pt-14 sm:pb-24 sm:pt-18" : "pb-20 pt-14 sm:pb-28 sm:pt-20"
      )}
    >
      {/* Full-bleed Parallax Background Photo */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Image
          src={backgroundImage}
          alt={backgroundAlt ?? ""}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
      </motion.div>

      {/* Rich Themed AA-Contrast Gradient Overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(125deg, color-mix(in srgb, #0B1F3A 86%, var(--theme-from, #0A7E82)) 0%, color-mix(in srgb, var(--theme-from, #0A7E82) 72%, #0B1F3A) 48%, color-mix(in srgb, var(--theme-to, #06B6D4) 68%, #0B1F3A) 100%)",
          opacity: 0.84,
        }}
        aria-hidden="true"
      />
      <div
        className="footer-grid-moving pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />

      {/* Ambient theme glow orbs */}
      <div
        className="hero-mesh-orb-a pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl"
        style={{ background: "var(--theme-to, #06B6D4)", opacity: 0.28 }}
        aria-hidden="true"
      />
      <div
        className="hero-mesh-orb-b pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "var(--theme-via, #1B3A63)", opacity: 0.26 }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {breadcrumbs && (
          <div className="mb-6 [&_a]:text-slate-200 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-300">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}

        <div className={cn("grid items-center gap-10 lg:gap-12", rightSlot && "lg:grid-cols-12")}>
          <div className={cn(rightSlot ? "lg:col-span-6" : "max-w-3xl")}>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--theme-to, #38BDF8)" }}
                aria-hidden="true"
              />
              {eyebrow}
            </span>

            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
              {subtitle}
            </p>

            {(primaryButton || secondaryButton) && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {primaryButton && (
                  <Button asChild variant={primaryVariant} size="lg">
                    <Link href={primaryButton.href}>
                      {primaryButton.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                )}
                {secondaryButton && (
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white/35 bg-white/10 text-white backdrop-blur-sm hover:border-white hover:bg-white/20 hover:text-white"
                  >
                    <Link href={secondaryButton.href}>{secondaryButton.label}</Link>
                  </Button>
                )}
              </div>
            )}
          </div>

          {rightSlot && <div className="lg:col-span-6">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}
