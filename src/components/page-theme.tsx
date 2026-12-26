import type { ReactNode } from "react";
import type { PageThemeName } from "@/lib/themes";

/**
 * Unified single-palette wrapper (navy #0E0E10 / #17171A / #232326, electric blue #F07A1A, white #FFFFFF).
 * Accepts optional legacy props so callers don't break.
 */
export function PageTheme({
  children,
}: {
  theme?: PageThemeName;
  verticalColor?: string;
  children: ReactNode;
}) {
  return <div className="bg-white text-[#5B5650]">{children}</div>;
}
