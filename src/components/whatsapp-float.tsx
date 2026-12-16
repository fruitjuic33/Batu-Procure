"use client";

import { contactInfo } from "@/lib/data";

export function WhatsAppFloat() {
  return (
    <a
      href={contactInfo.whatsappPrefilled}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-[max(1.5rem,env(safe-area-inset-left))] z-40 bg-foreground text-background font-bebas text-base px-5 py-3 hover:opacity-80 hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-lg"
    >
      WhatsApp
    </a>
  );
}