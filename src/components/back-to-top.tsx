"use client";

import { requestScrollToTop } from "@/lib/scroll";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={requestScrollToTop}
      className="hover:text-foreground transition-colors"
    >
      Back to top ↑
    </button>
  );
}
