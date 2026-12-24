"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { CustomEase } from "gsap/CustomEase";

let registered = false;

export function ensureGsapRegistered() {
  if (typeof window === "undefined" || registered) return;

  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase);

  // Reusable bespoke editorial easing curves
  CustomEase.create("cinematic", "0.16, 1, 0.3, 1");
  CustomEase.create("dramatic", "0.77, 0, 0.175, 1");
  CustomEase.create("editorialOut", "0.22, 1, 0.36, 1");

  registered = true;
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase };
