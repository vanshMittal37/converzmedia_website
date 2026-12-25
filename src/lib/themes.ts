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
 * Navy 950 #071633 | Navy 900 #0A1F44 | Navy 700 #1E3A6E
 * Blue 600 #0B63F6 | Blue 700 #0A52CC | Blue 100 #DCE9FF | Blue 50 #EEF4FF
 */
export const UNIFIED_THEME = {
  from: "#0A1F44",
  via: "#1E3A6E",
  to: "#0B63F6",
  soft: "#EEF4FF",
  border: "#DCE9FF",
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
