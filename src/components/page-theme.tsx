import type { ReactNode } from "react";
import type { PageThemeName } from "@/lib/themes";

/**
 * Unified single-palette wrapper (navy #06142E / #0B1F3A / #1B3A63, teal #0EA5A9, white #FFFFFF).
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
