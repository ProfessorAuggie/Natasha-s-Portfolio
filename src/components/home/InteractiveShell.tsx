"use client";
import { useState, useEffect, useLayoutEffect, type ReactNode } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data";
import Console, { Boot } from "../ui/Console";
import Modal from "../ui/Modal";
import SmoothScroll from "../motion/SmoothScroll";
import ScrollEffects from "../motion/ScrollEffects";
import PixelCat from "../motion/PixelCat";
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
  const [consoleOpen, launch] = useState(false),
    [resume, show] = useState(false);
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      ".primary,.secondary",
    );
    function move(e: PointerEvent) {
      if (
        e.pointerType !== "mouse" ||
        matchMedia("(prefers-reduced-motion:reduce)").matches ||
        document.documentElement.classList.contains("paused")
      )
        return;
      const el = e.currentTarget as HTMLElement;
      const b = el.getBoundingClientRect();
      el.style.translate =
        (e.clientX - b.left - b.width / 2) * 0.055 +
        "px " +
        (e.clientY - b.top - b.height / 2) * 0.1 +
        "px";
    }
    function reset(e: PointerEvent) {
      (e.currentTarget as HTMLElement).style.translate = "";
    }
    targets.forEach((el) => {
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", reset);
    });
    return () =>
      targets.forEach((el) => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", reset);
      });
  }, []);
  return (
    <>
      <Boot />
      <SmoothScroll paused={paused} />
      <ScrollEffects paused={paused} />
      <Console
        open={consoleOpen}
        onOpen={launch}
        paused={paused}
        pause={pause}
      />
      <main id="main" tabIndex={-1}>
        <Hero resume={() => show(true)} />
        {children}
      </main>
      <PixelCat />
      <Modal
        title={profile.name + " / Résumé"}
        open={resume}
        onClose={() => show(false)}
        maxWidth="max-w-3xl"
        toolbar={
          <div className="resume-tools">
            <a href={profile.resume} download>
              <Download size={17} aria-hidden /> Download PDF
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              aria-label="Open PDF in a new tab"
            >
              Open PDF <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
        }
      >
        {resumePreview}
      </Modal>
    </>
  );
}
