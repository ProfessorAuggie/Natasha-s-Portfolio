"use client";
import { useState } from "react";
import { ArrowUp, Command, Menu, Pause, Play } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { modules, profile } from "@/data";
import ThemeToggle from "@/components/ui/ThemeToggle";
import NavigationAssistant from "./NavigationAssistant";
import { useActiveSection } from "./useActiveSection";

export default function SiteHeader({
  paused,
  pause,
}: {
  paused: boolean;
  pause: (paused: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const currentSection = useActiveSection();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <motion.div
          className="scroll-progress"
          aria-hidden="true"
          style={{ scaleX: progress }}
        />
        <div className="frame">
          <a
            className="brand"
            href="#main"
            aria-label={profile.name + " · Back to top"}
          >
            <span className="sigil" aria-hidden="true" />
            {profile.name}
            <ArrowUp className="brand-up" size={17} aria-hidden />
          </a>
          <nav aria-label="Primary" id="navbar">
            {modules.map(([id, , label]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={currentSection === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="utilities">
            <ThemeToggle />
            <button
              className="motion-toggle"
              aria-label={paused ? "Resume motion" : "Pause motion"}
              onClick={() => pause(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
            <button
              className="key"
              aria-keyshortcuts="Control+v Meta+v"
              title="Open navigation assistant (Ctrl or Command + V)"
              onClick={() => setOpen(true)}
            >
              Assistant{" "}
              <span aria-hidden="true">
                <Command /> V
              </span>
            </button>
            <button
              className="mobile-menu"
              aria-label="Toggle navigation"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <NavigationAssistant open={open} onOpen={setOpen} />
    </>
  );
}
