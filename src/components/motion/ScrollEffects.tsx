"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { revealHeadings } from "./scroll/headings";
import {
  animateHero,
  animateTypewriter,
  animateAbout,
  animateGallery,
  animateDisclosures,
} from "./scroll/sections";
import { animateSkills } from "./scroll/skills";
import { animateContact } from "./scroll/contact";

gsap.registerPlugin(ScrollTrigger);
const motionAllowed = "(prefers-reduced-motion: no-preference)";

export default function ScrollEffects({ paused }: { paused: boolean }) {
  useEffect(() => {
    if (paused) return;
    const media = gsap.matchMedia();
    media.add(motionAllowed + " and (min-width: 780px)", animateTypewriter);
    media.add(motionAllowed, () => {
      animateHero();
      const restoreHeadings = revealHeadings();
      animateAbout();
      animateGallery();
      animateDisclosures();
      animateSkills();
      animateContact();
      // Expanding the additional projects moves every later scroll trigger.
      const more = document.querySelector(".more-projects");
      const refresh = () => ScrollTrigger.refresh();
      more?.addEventListener("toggle", refresh);
      return () => {
        more?.removeEventListener("toggle", refresh);
        restoreHeadings();
      };
    });
    return () => {
      media.revert();
    };
  }, [paused]);

  return null;
}
