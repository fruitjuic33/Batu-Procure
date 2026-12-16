"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { requestScrollToTop } from "@/lib/scroll";
import type { ComponentProps, MouseEvent } from "react";

type HomeLinkProps = Omit<ComponentProps<typeof Link>, "href">;

/**
 * A normal home link, with one extra behaviour: when the user is already on
 * the home page, clicking it scrolls back to the top instead of doing nothing.
 */
export function HomeLink({ onClick, ...props }: HomeLinkProps) {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    if (pathname === "/") {
      event.preventDefault();
      requestScrollToTop();
    }
  };

  return <Link href="/" {...props} onClick={handleClick} />;
}
