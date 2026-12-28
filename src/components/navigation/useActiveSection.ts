import { useEffect, useState } from "react";
import { modules } from "@/data";

export function useActiveSection() {
  const [currentSection, setCurrentSection] = useState("");
  useEffect(() => {
    const sections = modules
      .map(([id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    // Short sections near the footer may never reach the top of the viewport.
    let frame = 0;
    function update() {
      frame = 0;
      const bottom =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const mark = Math.max(90, innerHeight * 0.27);
      const active = bottom
        ? sections.at(-1)
        : sections.findLast(
            (section) => section.getBoundingClientRect().top <= mark,
          );
      setCurrentSection(active?.id ?? "");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return currentSection;
}
