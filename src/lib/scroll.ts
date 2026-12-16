export const SCROLL_TOP_EVENT = "batuprocure:scroll-top";

export type ScrollTopDetail = {
  handled: boolean;
};

/** Ask the active Lenis instance to return home, with a native fallback. */
export function requestScrollToTop() {
  if (typeof window === "undefined") return;

  const detail: ScrollTopDetail = { handled: false };
  window.dispatchEvent(new CustomEvent<ScrollTopDetail>(SCROLL_TOP_EVENT, { detail }));

  // Lenis owns its own scroll target, so update both it and the native scroll
  // position. Using auto here keeps the click reliable even mid-smooth-scroll.
  window.scrollTo(0, 0);
}
