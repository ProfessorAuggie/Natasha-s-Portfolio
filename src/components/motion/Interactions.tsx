"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

function motionAllowed() {
  return (
    !document.documentElement.classList.contains("paused") &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function ripple(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0 || !motionAllowed()) return;
  if (!(event.target instanceof Element)) return;
  const control = event.target.closest<HTMLElement>(
    "button:enabled, a.primary, a.secondary",
  );
  if (!control || control.matches('[aria-disabled="true"]')) return;
  const box = control.getBoundingClientRect();
  const ink = document.createElement("span");
  const style = getComputedStyle(control);
  ink.setAttribute("aria-hidden", "true");
  ink.className = "tap-ink";
  Object.assign(ink.style, {
    top: box.top + "px",
    left: box.left + "px",
    width: box.width + "px",
    height: box.height + "px",
    backgroundColor: style.color,
    borderRadius: style.borderRadius,
  });
  const point = event.clientX - box.x + "px " + (event.clientY - box.y) + "px";
  (control.closest("dialog") ?? document.body).append(ink);
  const wave = ink.animate(
    [
      { clipPath: "circle(0 at " + point + ")", opacity: 0.22 },
      { clipPath: "circle(120% at " + point + ")", opacity: 0 },
    ],
    { duration: 380, easing: "ease-out" },
  );
  wave.onfinish = wave.oncancel = () => ink.remove();
}

function reveal(event: Event) {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.naturalWidth) return;
  if (!image.closest(".cover, .sample-art, .showcase-art, .quick-art")) return;
  image.dataset.loaded = "true";
}

export default function Interactions() {
  const path = usePathname();
  const pointer = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const cursor = pointer.current!;
    const header = document.querySelector<HTMLElement>(".topbar");
    let tilted: HTMLElement | null = null;
    let last = scrollY;
    function reset() {
      tilted?.style.removeProperty("transform");
      tilted = null;
      cursor.hidden = true;
    }
    function move(e: PointerEvent) {
      if (
        !(e.target instanceof Element) ||
        e.pointerType !== "mouse" ||
        !motionAllowed() ||
        !matchMedia("(hover: hover) and (pointer: fine)").matches ||
        e.target.closest("dialog, input, select, video, .boot")
      ) {
        reset();
        return;
      }
      const art = e.target.closest<HTMLElement>(".cover");
      if (art !== tilted) reset();
      tilted = art;
      if (art) {
        const box = art.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.5;
        const y = (e.clientY - box.top) / box.height - 0.5;
        art.style.transform =
          "perspective(850px) rotateX(" +
          -y * 7 +
          "deg) rotateY(" +
          x * 7 +
          "deg)";
      }
      const label = e.target.closest(".project-grid a")
        ? "Explore"
        : e.target.closest(".sample-art, .showcase-art")
          ? e.target.closest("button")?.querySelector(".lucide-play")
            ? "Play"
            : "View"
          : e.target.closest(".publications a, .file nav a")
            ? "Read"
            : "";
      if (cursor.textContent !== label) cursor.textContent = label;
      cursor.hidden = false;
      const left = e.clientX + (e.clientX > innerWidth - 100 ? -88 : 15);
      const top = e.clientY + (e.clientY > innerHeight - 55 ? -40 : 15);
      cursor.style.transform = "translate(" + left + "px," + top + "px)";
    }
    function scroll() {
      const y = Math.max(0, scrollY);
      setShow(y > innerHeight * 0.8);
      if (Math.abs(last - y) > 12 || y < 90) {
        header?.classList.toggle("tucked", y > 160 && y > last);
        last = y;
      }
      reset();
    }
    scroll();
    document.addEventListener("pointerdown", ripple);
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", reset);
    document.addEventListener("keydown", reset);
    document.addEventListener("load", reveal, true);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      reset();
      header?.classList.remove("tucked");
      document.removeEventListener("pointerdown", ripple);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
      document.removeEventListener("keydown", reset);
      document.removeEventListener("load", reveal, true);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", scroll);
    };
  }, [path]);
  return (
    <>
      <div ref={pointer} className="cursor-dot" aria-hidden hidden />
      {show && (
        <button
          className="return-top"
          aria-label="Return to top"
          onClick={() => {
            const main = document.getElementById("main");
            if (main) {
              main.tabIndex = -1;
              main.focus({ preventScroll: true });
            }
            window.scrollTo({
              top: 0,
              behavior: motionAllowed() ? "smooth" : "instant",
            });
          }}
        >
          <ArrowUp size={19} aria-hidden />
        </button>
      )}
    </>
  );
}
