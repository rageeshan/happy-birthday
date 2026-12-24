"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/data/site-config";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { MusicControl } from "@/components/ui/MusicControl";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

const NAV_ITEMS = [
  { id: "beginning", label: "Our Story" },
  { id: "memories", label: "Memories" },
  { id: "little-things", label: "Little Things" },
  { id: "letter", label: "My Letter" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollTo, setLocked } = useSmoothScroll();

  useEffect(() => {
    let frameId: number | null = null;

    const updateActiveSection = () => {
      frameId = null;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 48);

      const probeY = Math.min(window.innerHeight * 0.35, 280);
      let currentActive = "";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          currentActive = item.id;
        }
      }

      // Ensure the final nav section highlights near the bottom of the page
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        currentActive = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }

      setActiveId((prev) => (prev === currentActive ? prev : currentActive));
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    setLocked(menuOpen);
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      setLocked(false);
    };
  }, [menuOpen, setLocked]);

  const handleNavigate = (id: string) => {
    setMenuOpen(false);
    scrollTo(`#${id}`, -20);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#3D6A96]/15 bg-[#F7FAFD]/88 py-3 shadow-[0_6px_24px_-12px_rgba(18,35,54,0.12)] backdrop-blur-md"
            : "bg-gradient-to-b from-[#EAF2FA]/85 via-[#EAF2FA]/45 to-transparent py-5"
        }`}
      >
        <div className="safe-px mx-auto flex max-w-[78rem] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="group flex items-baseline gap-2.5 text-left transition-opacity hover:opacity-85"
            aria-label={`${siteConfig.websiteName} — return to top`}
          >
            <span className="font-display text-lg tracking-wide text-[#122336] sm:text-xl">
              {siteConfig.websiteName}
            </span>
            {siteConfig.initials && (
              <span className="hidden text-[11px] uppercase tracking-[0.22em] text-[#3D6A96] sm:inline">
                {siteConfig.initials}
              </span>
            )}
          </button>

          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`relative py-1 text-xs uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? "text-[#3D6A96]"
                      : "text-[#122336]/75 hover:text-[#122336]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] w-5 rounded-full bg-[#3D6A96]"
                      transition={{
                        duration: MOTION_DURATION.fast,
                        ease: MOTION_EASE.out,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <MusicControl />

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3D6A96]/25 bg-[#F7FAFD]/75 text-[#122336] transition-colors hover:border-[#3D6A96] md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: MOTION_EASE.out }}
            className="fixed inset-0 z-30 flex flex-col justify-center bg-[#EAF2FA]/96 px-8 backdrop-blur-xl md:hidden"
          >
            <p className="mb-6 text-[11px] uppercase tracking-[0.28em] text-[#3D6A96]">
              Chapters
            </p>
            <nav className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className="flex items-baseline gap-4 border-b border-[#3D6A96]/15 pb-4 text-left"
                >
                  <span className="text-xs tracking-[0.2em] text-[#3D6A96]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-3xl text-[#122336]">
                    {item.label}
                  </span>
                </button>
              ))}
            </nav>
            <p className="mt-10 font-hand text-xl text-[#3D6A96]">
              {siteConfig.subtitle}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
