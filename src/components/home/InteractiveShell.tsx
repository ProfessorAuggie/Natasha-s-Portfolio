"use client";
import { useState, useEffect, type ReactNode } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data";
import Console, { Boot } from "../ui/Console";
import Modal from "../ui/Modal";
import Hero from "./Hero";

export default function InteractiveShell({
  children,
}: {
  children: ReactNode;
}) {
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
      <Console open={consoleOpen} onOpen={launch} />
      <main id="main">
        <Hero launch={() => launch(true)} resume={() => show(true)} />
        {children}
      </main>
      <Modal
        title={profile.name + " / Résumé"}
        open={resume}
        onClose={() => show(false)}
        maxWidth="max-w-4xl"
      >
        <div className="actions">
          <a href={profile.resume} download>
            <Download /> Download PDF
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Open in new tab{" "}
            <ArrowUpRight size={16} className="inline-block" aria-hidden />
          </a>
        </div>
        <iframe
          title="Resume preview"
          className="w-full h-[60vh] mt-4"
          src={profile.resume}
        />
      </Modal>
    </>
  );
}
