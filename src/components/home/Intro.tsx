"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { bootLines, profile } from "@/data";

export default function Intro() {
  const [line, set] = useState(-1);
  useEffect(() => {
    try {
      if (
        location.hash ||
        sessionStorage.getItem("boot") ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const started = window.setTimeout(() => {
        try {
          sessionStorage.setItem("boot", "1");
        } catch {
          /* Storage can be disabled. */
        }
      }, 0);
      return start(started);
    } catch {
      return;
    }
    function start(started: number) {
      set(0);
      const timer = window.setInterval(
        () => set((i) => Math.min(i + 1, bootLines.length)),
        470,
      );
      const end = window.setTimeout(() => {
        clearInterval(timer);
        skip();
      }, bootLines.length * 470);
      function skip() {
        set(bootLines.length);
      }
      window.addEventListener("keydown", skip, { once: true });
      return () => {
        clearTimeout(started);
        clearTimeout(end);
        clearInterval(timer);
        window.removeEventListener("keydown", skip);
      };
    }
  }, []);
  if (line < 0 || line >= bootLines.length) return null;
  return (
    <div className="boot" onClick={() => set(bootLines.length)}>
      <div>
        <div className="brand">{profile.name}</div>
        <p>{bootLines[line]}</p>
        <motion.div
          className="load"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: bootLines.length * 0.47 }}
        />
        <button onClick={() => set(bootLines.length)}>Skip intro →</button>
      </div>
    </div>
  );
}
