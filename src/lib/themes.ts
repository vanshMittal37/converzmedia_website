import type { CSSProperties } from "react";

export type PageThemeName =
  | "home"
  | "about"
  | "services"
  | "advertisers"
  | "publishers"
  | "quality"
  | "contact"
  | "verticals";

/**
 * Single unified warm agency palette across every page & vertical:
 * Ink 950 #0E0E10 | Ink 900 #17171A | Ink 800 #232326
 * Orange 500 #F07A1A | Orange 600 #DB6410 | Orange 100 #FDE6D0
 * Cream 50 #FBF6F0 | Cream 100 #F5ECE1 | White #FFFFFF
 */
export const UNIFIED_THEME = {
  from: "#17171A",
  via: "#232326",
  to: "#F07A1A",
  soft: "#FDE6D0",
  border: "#E7DDD1",
} as const;

export const PAGE_THEMES: Record<PageThemeName, typeof UNIFIED_THEME> = {
  home: UNIFIED_THEME,
  about: UNIFIED_THEME,
  services: UNIFIED_THEME,
  advertisers: UNIFIED_THEME,
  publishers: UNIFIED_THEME,
  quality: UNIFIED_THEME,
  contact: UNIFIED_THEME,
  verticals: UNIFIED_THEME,
};

export function getPageThemeStyle(_name?: PageThemeName): CSSProperties {
  return {
    "--theme-from": UNIFIED_THEME.from,
    "--theme-via": UNIFIED_THEME.via,
    "--theme-to": UNIFIED_THEME.to,
    "--theme-soft": UNIFIED_THEME.soft,
    "--theme-border": UNIFIED_THEME.border,
  } as CSSProperties;
}

export function getVerticalThemeStyle(_hex?: string): CSSProperties {
  return getPageThemeStyle();
}
