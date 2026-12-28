"use client";
import { useState, useLayoutEffect, type ReactNode } from "react";
import SiteHeader from "@/components/navigation/SiteHeader";
import ResumeDialog from "@/components/resume/ResumeDialog";
import { useMagneticButtons } from "@/components/motion/useMagneticButtons";
import Intro from "./Intro";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ScrollEffects from "@/components/motion/ScrollEffects";
import PixelCat from "@/components/motion/PixelCat";
import Hero from "./Hero";

export default function InteractiveShell({
  children,
  resumePreview,
}: {
  children: ReactNode;
  resumePreview: ReactNode;
}) {
  const [paused, pause] = useState(false);
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("paused", paused);
    return () => document.documentElement.classList.remove("paused");
  }, [paused]);
  const [resumeOpen, setResumeOpen] = useState(false);
  useMagneticButtons();
  return (
    <>
      <Intro />
      <SmoothScroll paused={paused} />
      <ScrollEffects paused={paused} />
      <SiteHeader paused={paused} pause={pause} />
      <main id="main" tabIndex={-1}>
        <Hero resume={() => setResumeOpen(true)} />
        {children}
      </main>
      <PixelCat />
      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)}>
        {resumePreview}
      </ResumeDialog>
    </>
  );
}
