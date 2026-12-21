"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export function ChromeWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/go")) {
    return null;
  }
  return <>{children}</>;
}
