import type { CSSProperties } from "react";
import { hexToRgba } from "@/lib/utils";

export type PageThemeName =
  | "home"
  | "about"
  | "services"
  | "advertisers"
  | "publishers"
  | "quality"
  | "contact"
  | "verticals";

export interface ThemePalette {
  from: string;
  via: string;
  to: string;
  soft: string;
  border: string;
  accent?: string;
}

export const PAGE_THEMES: Record<PageThemeName, ThemePalette> = {
  home: {
    from: "#2563EB",
    via: "#7C3AED",
    to: "#06B6D4",
    soft: "#EFF6FF",
    border: "rgba(37, 99, 235, 0.24)",
  },
  about: {
    from: "#4F46E5",
    via: "#9333EA",
    to: "#EC4899",
    soft: "#EEF2FF",
    border: "rgba(79, 70, 229, 0.24)",
  },
  services: {
    from: "#0D9488",
    via: "#10B981",
    to: "#06B6D4",
    soft: "#F0FDFA",
    border: "rgba(13, 148, 136, 0.24)",
  },
  advertisers: {
    from: "#0B1B3F",
    via: "#1E3A8A",
    to: "#2563EB",
    soft: "#EFF6FF",
    border: "rgba(37, 99, 235, 0.28)",
    accent: "#F59E0B",
  },
  publishers: {
    from: "#9333EA",
    via: "#C026D3",
    to: "#DB2777",
    soft: "#FAF5FF",
    border: "rgba(147, 51, 234, 0.24)",
  },
  quality: {
    from: "#059669",
    via: "#0D9488",
    to: "#0EA5E9",
    soft: "#ECFDF5",
    border: "rgba(5, 150, 105, 0.24)",
  },
  contact: {
    from: "#0EA5E9",
    via: "#6366F1",
    to: "#8B5CF6",
    soft: "#F0F9FF",
    border: "rgba(14, 165, 233, 0.24)",
  },
  verticals: {
    from: "#2563EB",
    via: "#0EA5E9",
    to: "#06B6D4",
    soft: "#EFF6FF",
    border: "rgba(37, 99, 235, 0.24)",
  },
};

export function createThemeStyle(palette: ThemePalette): CSSProperties {
  return {
    "--theme-from": palette.from,
    "--theme-via": palette.via,
    "--theme-to": palette.to,
    "--theme-soft": palette.soft,
    "--theme-border": palette.border,
  } as CSSProperties;
}

export function getPageThemeStyle(theme: PageThemeName): CSSProperties {
  return createThemeStyle(PAGE_THEMES[theme] ?? PAGE_THEMES.home);
}

export function getVerticalThemeStyle(hex: string): CSSProperties {
  return createThemeStyle({
    from: hex,
    via: hex,
    to: "#0B1B3F",
    soft: hexToRgba(hex, 0.08),
    border: hexToRgba(hex, 0.26),
  });
}
