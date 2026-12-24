"use client";

import React from "react";
import { memories } from "@/data/memories";
import { HorizontalMemories } from "@/components/sections/HorizontalMemories";

export function MemoryGallery() {
  return <HorizontalMemories id="memories" items={memories} />;
}
