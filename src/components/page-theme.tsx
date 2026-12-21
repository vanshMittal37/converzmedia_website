import type { ReactNode } from "react";
import {
  getPageThemeStyle,
  getVerticalThemeStyle,
  type PageThemeName,
} from "@/lib/themes";

export function PageTheme({
  theme,
  verticalColor,
  children,
}: {
  theme?: PageThemeName;
  verticalColor?: string;
  children: ReactNode;
}) {
  const style = verticalColor
    ? getVerticalThemeStyle(verticalColor)
    : getPageThemeStyle(theme ?? "home");

  return (
    <div data-page-theme={verticalColor ? "vertical" : theme ?? "home"} style={style}>
      {children}
    </div>
  );
}
