"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/site-config";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { AnimatedCursor } from "@/components/ui/AnimatedCursor";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EntranceExperience } from "@/components/sections/EntranceExperience";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { BeginningSection } from "@/components/sections/BeginningSection";
import { MemoryGallery } from "@/components/gallery/MemoryGallery";
import { HerGallery } from "@/components/sections/HerGallery";
import { AppreciationCards } from "@/components/sections/AppreciationCards";
import { OpenWhenNotes } from "@/components/sections/OpenWhenNotes";
import { BirthdayCelebration } from "@/components/sections/BirthdayCelebration";
import { LoveLetter } from "@/components/sections/LoveLetter";
import { FinalSection } from "@/components/sections/FinalSection";

export default function HomePage() {
  const [entranceVisible, setEntranceVisible] = useState(
    siteConfig.enableEntrance
  );

  return (
    <SmoothScrollProvider>
      <ScrollProgress />
      <AnimatedCursor />
      <EntranceExperience
        visible={entranceVisible}
        onDismiss={() => setEntranceVisible(false)}
      />

      <div className="relative flex min-h-dvh flex-col">
        <SiteHeader />

        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          <CinematicHero />
          <BeginningSection />
          <MemoryGallery />
          <HerGallery />
          <AppreciationCards />
          <OpenWhenNotes />
          <BirthdayCelebration />
          <LoveLetter />
          <FinalSection />
        </main>

        <SiteFooter
          onReplayEntrance={() => {
            window.scrollTo({ top: 0, behavior: "auto" });
            setEntranceVisible(true);
          }}
        />
      </div>
    </SmoothScrollProvider>
  );
}
