"use client";

import React from "react";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  EntranceExperience,
  resetEntranceSession,
} from "@/components/sections/EntranceExperience";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { BeginningSection } from "@/components/sections/BeginningSection";
import { MemoryGallery } from "@/components/gallery/MemoryGallery";
import { Timeline } from "@/components/sections/Timeline";
import { AppreciationCards } from "@/components/sections/AppreciationCards";
import { OpenWhenNotes } from "@/components/sections/OpenWhenNotes";
import { BirthdayCelebration } from "@/components/sections/BirthdayCelebration";
import { LoveLetter } from "@/components/sections/LoveLetter";
import { FinalSection } from "@/components/sections/FinalSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <EntranceExperience />

      <div className="relative flex min-h-dvh flex-col">
        <SiteHeader />

        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          <CinematicHero />
          <BeginningSection />
          <MemoryGallery />
          <Timeline />
          <AppreciationCards />
          <OpenWhenNotes />
          <BirthdayCelebration />
          <LoveLetter />
          <FinalSection />
        </main>

        <SiteFooter
          onReplayEntrance={() => {
            window.scrollTo({ top: 0, behavior: "auto" });
            resetEntranceSession();
          }}
        />
      </div>
    </SmoothScrollProvider>
  );
}
