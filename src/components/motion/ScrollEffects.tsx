"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function parseStat(raw: string) {
  const match = raw.trim().match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numberText, suffix] = match;
  const decimals = numberText.includes(".")
    ? numberText.split(".")[1].length
    : 0;
  return { prefix, target: Number(numberText), decimals, suffix };
}

function splitHeadingWords(element: HTMLElement) {
  if (element.dataset.gsSplit === "1") return null;
  const original = element.textContent ?? "";
  const words = original.trim().split(/\s+/);
  if (words.length < 1 || !words[0]) return null;
  element.dataset.gsSplit = "1";
  element.setAttribute("aria-label", original.trim());
  element.innerHTML = "";
  const spans: HTMLSpanElement[] = [];
  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.className = "gs-word";
    span.setAttribute("aria-hidden", "true");
    span.textContent = word;
    element.appendChild(span);
    spans.push(span);
    if (index < words.length - 1) {
      element.appendChild(document.createTextNode(" "));
    }
  });
  return {
    spans,
    restore() {
      element.textContent = original;
      element.removeAttribute("aria-label");
      delete element.dataset.gsSplit;
    },
  };
}

export default function ScrollEffects() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      (context: gsap.Context) => {
        if (document.documentElement.classList.contains("paused")) return;

        const restorers: (() => void)[] = [];

        // 1. Hero parallax & light heading blur on scroll out
        const hero = document.querySelector<HTMLElement>(".hero");
        const heroHeading = document.querySelector<HTMLElement>(".hero h1");
        const heroCard = document.querySelector<HTMLElement>(".typewriter");
        if (hero && heroHeading) {
          gsap.to(heroHeading, {
            y: -48,
            opacity: 0.25,
            filter: "blur(6px)",
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          });
        }
        if (hero && heroCard) {
          gsap.to(heroCard, {
            y: -86,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          });
        }

        // 2. Section headings: word-by-word blur-to-sharp tied to scroll
        const headings = document.querySelectorAll<HTMLElement>(
          ".module:not(#contact) .heading h2, #creative .gallery-header h2",
        );
        headings.forEach((heading) => {
          const split = splitHeadingWords(heading);
          if (!split) return;
          restorers.push(split.restore);
          gsap.fromTo(
            split.spans,
            { opacity: 0.22, filter: "blur(4px)" },
            {
              opacity: 1,
              filter: "blur(0px)",
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: heading,
                start: "top 90%",
                end: "top 56%",
                scrub: 0.5,
              },
            },
          );
        });

        // 3. Stats count-up once when entering view (keeps suffixes +, M, K, %, ×)
        const statNodes = document.querySelectorAll<HTMLElement>(
          ".stat-item strong[data-countup]",
        );
        statNodes.forEach((node) => {
          const raw = node.dataset.countup ?? node.textContent ?? "";
          const parsed = parseStat(raw);
          if (!parsed) return;
          const counter = { value: 0 };
          ScrollTrigger.create({
            trigger: node,
            start: "top 92%",
            once: true,
            onEnter: () => {
              gsap.to(counter, {
                value: parsed.target,
                duration: 0.9,
                ease: "power3.out",
                onUpdate: () => {
                  const formatted =
                    parsed.decimals > 0
                      ? counter.value.toFixed(parsed.decimals)
                      : Math.round(counter.value).toString();
                  node.textContent = parsed.prefix + formatted + parsed.suffix;
                },
                onComplete: () => {
                  node.textContent = raw;
                },
              });
            },
          });
        });

        // 4. About: portrait parallax & staggered bio/education reveal
        const about = document.querySelector<HTMLElement>("#about");
        const portrait = document.querySelector<HTMLElement>(
          "#about .profile figure",
        );
        const bioItems = document.querySelectorAll<HTMLElement>(
          "#about .profile > div > p, #about .profile > div > h3",
        );
        if (about && portrait) {
          gsap.fromTo(
            portrait,
            { y: 26 },
            {
              y: -26,
              ease: "none",
              scrollTrigger: {
                trigger: about,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        }
        if (about && bioItems.length) {
          gsap.fromTo(
            bioItems,
            { opacity: 0.12, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.09,
              ease: "power2.out",
              scrollTrigger: {
                trigger: about,
                start: "top 82%",
                once: true,
              },
            },
          );
        }

        // 5. Work samples: briefs & showcase entrance + subtle artwork drift
        const creative = document.querySelector<HTMLElement>("#creative");
        const creativeParts = document.querySelectorAll<HTMLElement>(
          "#creative .briefs, #creative .showcase",
        );
        const showcaseArt = document.querySelector<HTMLElement>(
          "#creative .showcase-art",
        );
        if (creative && creativeParts.length) {
          gsap.fromTo(
            creativeParts,
            { opacity: 0.12, y: 24, scale: 0.985 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              stagger: 0.12,
              ease: "power2.out",
              scrollTrigger: {
                trigger: creative,
                start: "top 84%",
                once: true,
              },
            },
          );
        }
        if (creative && showcaseArt) {
          gsap.fromTo(
            showcaseArt,
            { y: 14 },
            {
              y: -14,
              ease: "none",
              scrollTrigger: {
                trigger: creative,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        }

        // 6. Experience: staggered row slide-in for detailed & compact roles
        const experienceRows = document.querySelectorAll<HTMLElement>(
          "#experience .disclosures details",
        );
        if (experienceRows.length) {
          gsap.fromTo(
            experienceRows,
            { opacity: 0.1, x: -20 },
            {
              opacity: 1,
              x: 0,
              duration: 0.55,
              stagger: 0.09,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#experience .disclosures",
                start: "top 85%",
                once: true,
              },
            },
          );
        }
        const compactRows = document.querySelectorAll<HTMLElement>(
          "#experience .compact-roles details",
        );
        if (compactRows.length) {
          gsap.fromTo(
            compactRows,
            { opacity: 0.1, x: -16 },
            {
              opacity: 1,
              x: 0,
              duration: 0.5,
              stagger: 0.07,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#experience .compact-roles",
                start: "top 88%",
                once: true,
              },
            },
          );
        }

        // 7. Marketing Insights: staggered row slide-in
        const reportRows = document.querySelectorAll<HTMLElement>(
          "#reports .disclosures details",
        );
        if (reportRows.length) {
          gsap.fromTo(
            reportRows,
            { opacity: 0.1, x: -20 },
            {
              opacity: 1,
              x: 0,
              duration: 0.55,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#reports .disclosures",
                start: "top 85%",
                once: true,
              },
            },
          );
        }

        // 8. Skills & Tools: scrubbed panel lift, serif parallax, blur-to-sharp & row reveal
        const tools = document.querySelector<HTMLElement>("#tools");
        const toolTabs = document.querySelectorAll<HTMLElement>(
          "#tools .filters button",
        );
        const toolPanel =
          document.querySelector<HTMLElement>("#tools .network");
        const toolTitle =
          document.querySelector<HTMLElement>("#tools .network h3");
        const toolItems =
          document.querySelectorAll<HTMLElement>("#tools .network li");
        if (tools && toolTabs.length) {
          gsap.fromTo(
            toolTabs,
            { opacity: 0.15, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: tools,
                start: "top 88%",
                once: true,
              },
            },
          );
        }
        if (toolPanel) {
          gsap.fromTo(
            toolPanel,
            { y: 34, scale: 0.975 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: toolPanel,
                start: "top 96%",
                end: "top 52%",
                scrub: 0.6,
              },
            },
          );
        }
        if (toolTitle && toolPanel) {
          gsap.fromTo(
            toolTitle,
            { opacity: 0.25, filter: "blur(4px)" },
            {
              opacity: 1,
              filter: "blur(0px)",
              ease: "none",
              scrollTrigger: {
                trigger: toolPanel,
                start: "top 95%",
                end: "top 58%",
                scrub: 0.5,
              },
            },
          );
          gsap.fromTo(
            toolTitle,
            { y: 20 },
            {
              y: -12,
              ease: "none",
              scrollTrigger: {
                trigger: toolPanel,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        }
        if (toolItems.length && toolPanel) {
          gsap.fromTo(
            toolItems,
            { opacity: 0.15, x: 28 },
            {
              opacity: 1,
              x: 0,
              stagger: 0.09,
              ease: "none",
              scrollTrigger: {
                trigger: toolPanel,
                start: "top 94%",
                end: "top 54%",
                scrub: 0.5,
              },
            },
          );
        }

        // 9. Contact headline, copy, actions & envelope + footer reveal
        const contactTargets = document.querySelectorAll<HTMLElement>(
          "#contact .heading h2, #contact p, #contact .actions > *",
        );
        if (contactTargets.length) {
          gsap.fromTo(
            contactTargets,
            { opacity: 0.05, y: 20, filter: "blur(5px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.7,
              stagger: 0.09,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#contact",
                start: "top 95%",
                once: true,
              },
            },
          );
        }
        const contactLetter = document.querySelector<HTMLElement>(
          "#contact .contact-letter",
        );
        if (contactLetter) {
          gsap.fromTo(
            contactLetter,
            { opacity: 0.1, y: 28, rotate: -3 },
            {
              opacity: 1,
              y: 0,
              rotate: 0,
              duration: 0.75,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#contact",
                start: "top 90%",
                once: true,
              },
            },
          );
        }
        const footer = document.querySelector<HTMLElement>("footer.frame");
        if (footer) {
          gsap.fromTo(
            footer,
            { opacity: 0.15, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
              scrollTrigger: {
                trigger: footer,
                start: "top 98%",
                once: true,
              },
            },
          );
        }

        // Cleanup word wrappers when matchMedia reverts
        context.add(() => () => {
          restorers.forEach((restore) => restore());
        });
      },
    );

    // 5. Projects pinned horizontal scroll on desktop (>= 800px)
    mm.add(
      "(min-width: 800px) and (prefers-reduced-motion: no-preference)",
      () => {
        if (document.documentElement.classList.contains("paused")) return;
        const section = document.querySelector<HTMLElement>("#projects");
        const viewport = document.querySelector<HTMLElement>(
          ".projects-scroll-viewport",
        );
        const track = document.querySelector<HTMLElement>(
          ".projects-scroll-track",
        );
        const bar = document.querySelector<HTMLElement>(
          ".projects-progress-bar",
        );
        if (!section || !viewport || !track) return;
        const sectionEl = section;
        const viewportEl = viewport;
        const trackEl = track;

        let active = true;
        let tween: gsap.core.Tween | null = null;

        function buildPin() {
          tween?.scrollTrigger?.kill();
          tween?.kill();
          tween = null;
          gsap.set(trackEl, { x: 0 });
          if (bar) gsap.set(bar, { scaleX: 0 });
          if (!active || !matchMedia("(min-width: 800px)").matches) return;

          const distance = Math.max(
            0,
            trackEl.scrollWidth - viewportEl.clientWidth,
          );
          if (distance <= 8) return;

          tween = gsap.to(trackEl, {
            x: -distance,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 24px",
              end: () => `+=${distance}`,
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 1,
              onUpdate: (self) => {
                if (bar) gsap.set(bar, { scaleX: self.progress });
              },
            },
          });
        }

        buildPin();
        ScrollTrigger.refresh();
        const onFilter = () => {
          requestAnimationFrame(() => {
            if (!active) return;
            buildPin();
            ScrollTrigger.refresh();
          });
        };
        window.addEventListener("portfolio:projects-filtered", onFilter);

        return () => {
          active = false;
          window.removeEventListener("portfolio:projects-filtered", onFilter);
          tween?.scrollTrigger?.kill();
          tween?.kill();
          gsap.set(trackEl, { clearProps: "transform" });
          if (bar) gsap.set(bar, { clearProps: "transform" });
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
