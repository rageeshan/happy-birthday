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
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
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
            ? "border-b border-[#E9D5B5]/12 bg-[#160F13]/82 py-3 backdrop-blur-md"
            : "bg-gradient-to-b from-[#160F13]/65 to-transparent py-5"
        }`}
      >
        <div className="safe-px mx-auto flex max-w-[78rem] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="group flex items-baseline gap-2.5 text-left transition-opacity hover:opacity-90"
            aria-label={`${siteConfig.websiteName} — return to top`}
          >
            <span className="font-display text-lg tracking-wide text-[#FFF7F0] sm:text-xl">
              {siteConfig.websiteName}
            </span>
            {siteConfig.initials && (
              <span className="hidden text-[11px] uppercase tracking-[0.22em] text-[#E9D5B5]/70 sm:inline">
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
                      ? "text-[#E9D5B5]"
                      : "text-[#FFF7F0]/75 hover:text-[#FFF7F0]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-0 -bottom-0.5 mx-auto h-[1px] w-4 bg-[#E9D5B5]"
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9D5B5]/20 bg-[#160F13]/50 text-[#FFF7F0] transition-colors hover:border-[#E9D5B5]/50 md:hidden"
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
            className="fixed inset-0 z-30 flex flex-col justify-center bg-[#160F13]/96 px-8 backdrop-blur-xl md:hidden"
          >
            <p className="mb-6 text-[11px] uppercase tracking-[0.28em] text-[#E9D5B5]/65">
              Chapters
            </p>
            <nav className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className="flex items-baseline gap-4 border-b border-[#E9D5B5]/10 pb-4 text-left"
                >
                  <span className="text-xs tracking-[0.2em] text-[#D89BA8]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-3xl text-[#FFF7F0]">
                    {item.label}
                  </span>
                </button>
              ))}
            </nav>
            <p className="mt-10 font-hand text-xl text-[#D89BA8]/85">
              {siteConfig.subtitle}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
