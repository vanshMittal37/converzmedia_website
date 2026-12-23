"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { isTodoValue } from "@/lib/utils";

export function FloatingWhatsApp({
  whatsapp,
  ariaLabel,
  prefillText,
}: {
  whatsapp: string;
  ariaLabel: string;
  prefillText: string;
}) {
  const pathname = usePathname();
  const cleanNumber = whatsapp.replace(/\D/g, "");
  const configured = whatsapp.trim().length > 0 && !isTodoValue(whatsapp) && cleanNumber.length >= 7;

  // Hidden on prelander routes and whenever no WhatsApp number is configured
  if (!configured || pathname.startsWith("/prelanders") || pathname.startsWith("/go")) {
    return null;
  }

  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(prefillText)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#10B981] text-white shadow-[0_12px_28px_-6px_rgba(16,185,129,0.55)] transition-transform duration-200 hover:scale-105 hover:bg-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
