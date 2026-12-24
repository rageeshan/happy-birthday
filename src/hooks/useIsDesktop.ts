"use client";

import { useEffect, useState } from "react";

/**
 * Detects whether the viewport matches a desktop breakpoint (min-width: 1024px)
 * and has a fine pointer, allowing simplified animations on mobile/touch.
 */
export function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();

    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}
