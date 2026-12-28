"use client";
import { type CSSProperties, useEffect, useRef, useState } from "react";

export default function PixelCat() {
  const [state, setState] = useState<"idle" | "walk">("idle");
  const [direction, setDirection] = useState<"right" | "left">("right");
  const [offset, setOffset] = useState(0);
  const lastY = useRef(0);
  const idleTimer = useRef<number | null>(null);

  useEffect(() => {
    lastY.current = window.scrollY;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    function onScroll() {
      if (
        reduced.matches ||
        document.documentElement.classList.contains("paused")
      ) {
        setState("idle");
        return;
      }
      const y = window.scrollY;
      const delta = y - lastY.current;
      lastY.current = y;
      if (Math.abs(delta) < 1) return;

      setDirection(delta > 0 ? "right" : "left");
      setState("walk");

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const ratio = Math.min(1, Math.max(0, y / maxScroll));
      const travel = Math.min(Math.max(0, window.innerWidth - 96), 220);
      setOffset(ratio * travel);

      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => {
        setState("idle");
      }, 190);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
    };
  }, []);

  return (
    <div
      className="pixel-cat"
      data-state={state}
      data-dir={direction}
      aria-hidden="true"
      style={{ "--walk": `${offset.toFixed(1)}px` } as CSSProperties}
    >
      <svg
        viewBox="0 0 18 14"
        width="44"
        height="34"
        shapeRendering="crispEdges"
        className="pixel-cat-sprite"
      >
        <g className="cat-tail">
          <rect x="1" y="5" width="2" height="2" fill="currentColor" />
          <rect x="2" y="3" width="2" height="2" fill="currentColor" />
        </g>
        <rect x="4" y="6" width="8" height="5" fill="currentColor" />
        <rect x="10" y="3" width="5" height="5" fill="currentColor" />
        <rect x="10" y="1" width="1.5" height="2" fill="currentColor" />
        <rect x="13.5" y="1" width="1.5" height="2" fill="currentColor" />
        <rect x="13" y="4.5" width="1.2" height="1.2" fill="var(--bg)" />
        <rect x="15" y="5.5" width="1.4" height="1" fill="var(--accent)" />
        <rect
          x="5"
          y="11"
          width="2"
          height="2.5"
          fill="currentColor"
          className="cat-leg-a"
        />
        <rect
          x="9.5"
          y="11"
          width="2"
          height="2.5"
          fill="currentColor"
          className="cat-leg-b"
        />
      </svg>
    </div>
  );
}
