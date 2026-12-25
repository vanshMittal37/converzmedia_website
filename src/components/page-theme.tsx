import type { ReactNode } from "react";
import type { PageThemeName } from "@/lib/themes";

/**
 * Unified single-palette wrapper (navy #071633 / #0A1F44 / #1E3A6E, electric blue #0B63F6, white #FFFFFF).
 * Accepts optional legacy props so callers don't break.
 */
export function PageTheme({
  children,
}: {
  theme?: PageThemeName;
  verticalColor?: string;
  children: ReactNode;
}) {
  return <div className="bg-white text-[#475569]">{children}</div>;
}
