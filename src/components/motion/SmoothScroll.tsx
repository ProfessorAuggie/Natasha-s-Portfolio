"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ paused }: { paused: boolean }) {
  useEffect(() => {
    const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReduced.matches || paused) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    function syncPauseAndDialogs() {
      const paused = document.documentElement.classList.contains("paused");
      const dialogOpen = Boolean(document.querySelector("dialog[open]"));
      if (paused || dialogOpen) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }

    const observer = new MutationObserver(syncPauseAndDialogs);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });

    function onAnchorClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>(
        'a[href^="#"], a[href^="/#"]',
      );
      if (!anchor) return;
      const raw = anchor.getAttribute("href");
      if (!raw) return;
      const hash = raw.startsWith("/#") ? raw.slice(1) : raw;
      if (hash.length < 2) return;
      if (raw.startsWith("/#") && location.pathname !== "/") return;
      const destination = document.getElementById(hash.slice(1));
      if (!destination) return;
      if (document.documentElement.classList.contains("paused")) return;
      event.preventDefault();
      if (anchor.closest("dialog")) lenis.start();
      lenis.scrollTo(destination, { offset: -82, force: true });
      if (!destination.hasAttribute("tabindex")) destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
      history.pushState(null, "", hash);
    }

    document.addEventListener("click", onAnchorClick);
    syncPauseAndDialogs();

    return () => {
      document.removeEventListener("click", onAnchorClick);
      observer.disconnect();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [paused]);

  return null;
}
