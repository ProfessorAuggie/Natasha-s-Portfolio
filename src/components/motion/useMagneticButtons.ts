import { useEffect } from "react";

export function useMagneticButtons() {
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
}
