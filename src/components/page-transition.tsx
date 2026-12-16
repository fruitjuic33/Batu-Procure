"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

/**
 * One-shot keyed overlay that flashes on route changes (not on first load,
 * where an opaque overlay would just delay the first paint) and fades out
 * via CSS alone. It stays in the DOM at opacity 0 after finishing, but is
 * pointer-events-none so it never blocks.
 */
export function PageTransition() {
  const pathname = usePathname();
  const [seenPathname, setSeenPathname] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);

  // Adjust state during render when the pathname changes (React's
  // recommended pattern for deriving state from previous props).
  if (seenPathname !== pathname) {
    setSeenPathname(pathname);
    setHasNavigated(true);
  }

  if (!hasNavigated) {
    return <div aria-hidden className="pointer-events-none fixed inset-0 z-[80] opacity-0" />;
  }

  return (
    <div
      key={pathname}
      aria-hidden
      className="page-transition pointer-events-none fixed inset-0 z-[80]"
    />
  );
}
