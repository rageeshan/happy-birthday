"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Lenis from "lenis";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  setLocked: (locked: boolean) => void;
  refreshScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  setLocked: () => {},
  refreshScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockedRef = useRef<boolean>(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();

    if (prefersReduced) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.15,
    });

    lenisRef.current = lenis;

    // Respect lock state if a child effect (e.g. EntranceExperience) already locked before Lenis initialized
    if (lockedRef.current) {
      lenis.stop();
    }

    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", handleScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Pause animation loop when tab is hidden, and keep stopped if currently locked
    const handleVisibility = () => {
      if (document.hidden || lockedRef.current) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    // Refresh ScrollTrigger once fonts and layout stabilize
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }
    const timer = window.setTimeout(() => {
      if (!cancelled) ScrollTrigger.refresh();
    }, 450);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
      lenis.off("scroll", handleScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = 0) => {
      if (lockedRef.current) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset, duration: 1.2 });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
      } else if (typeof target === "string") {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: "auto", block: "start" });
        }
      } else {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      }
    },
    []
  );

  const setLocked = useCallback((locked: boolean) => {
    lockedRef.current = locked;

    if (lenisRef.current) {
      if (locked) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }

    if (typeof document !== "undefined") {
      const overflowValue = locked ? "hidden" : "";
      const overscrollValue = locked ? "none" : "";
      document.documentElement.style.overflow = overflowValue;
      document.documentElement.style.overscrollBehavior = overscrollValue;
      document.body.style.overflow = overflowValue;
      document.body.style.overscrollBehavior = overscrollValue;
    }

    if (!locked) {
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }
  }, []);

  const refreshScroll = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, setLocked, refreshScroll }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
