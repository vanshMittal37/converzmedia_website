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
 * Single unified brand palette across every page & vertical:
 * Navy 950 #06142E | Navy 900 #0B1F3A | Navy 700 #1B3A63
 * Teal 500 #0EA5A9 | Cyan 500 #06B6D4 | Teal 50 #ECFEFF
 */
export const UNIFIED_THEME = {
  from: "#0B1F3A",
  via: "#1B3A63",
  to: "#0EA5A9",
  soft: "#ECFEFF",
  border: "rgba(14, 165, 169, 0.28)",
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
