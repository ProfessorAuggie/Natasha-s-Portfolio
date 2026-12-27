"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (
      prefersReduced.matches ||
      document.documentElement.classList.contains("paused")
    ) {
      return;
    }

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
      lenis.scrollTo(destination, { offset: -82 });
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
  }, []);

  return null;
}
