"use client";

import { useEffect, useState } from "react";

/**
 * Detects fine pointer + hover support (typical mouse/trackpad desktop)
 * so magnetic buttons, 3D tilt, and cursor cues stay disabled on touch screens.
 */
export function usePointerCapabilities(): { hasFinePointer: boolean } {
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setHasFinePointer(mq.matches);
    update();

    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return { hasFinePointer };
}
