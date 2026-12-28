import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function pinProjects() {
  const section = document.querySelector<HTMLElement>("#projects");
  const viewport = document.querySelector<HTMLElement>(
    ".projects-scroll-viewport",
  );
  const track = document.querySelector<HTMLElement>(".projects-scroll-track");
  const bar = document.querySelector<HTMLElement>(".projects-progress-bar");
  if (!section || !viewport || !track) return;
  const sectionEl = section;
  const viewportEl = viewport;
  let trackEl = track;

  let refreshFrame = 0;
  let tween: gsap.core.Tween | null = null;

  function buildPin() {
    tween?.scrollTrigger?.kill();
    tween?.kill();
    tween = null;
    trackEl =
      viewportEl.querySelector<HTMLElement>(".projects-scroll-track") ??
      trackEl;
    gsap.set(trackEl, { x: 0 });
    if (bar) gsap.set(bar, { scaleX: 0 });

    const distance = Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);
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
  const scheduleRefresh = () => {
    if (refreshFrame) return;
    refreshFrame = requestAnimationFrame(() => {
      refreshFrame = 0;
      buildPin();
      ScrollTrigger.refresh();
    });
  };
  window.addEventListener("portfolio:projects-filtered", scheduleRefresh);
  window.addEventListener("resize", scheduleRefresh);

  return () => {
    cancelAnimationFrame(refreshFrame);
    window.removeEventListener("portfolio:projects-filtered", scheduleRefresh);
    window.removeEventListener("resize", scheduleRefresh);
    tween?.scrollTrigger?.kill();
    tween?.kill();
    gsap.set(trackEl, { clearProps: "transform" });
    if (bar) gsap.set(bar, { clearProps: "transform" });
  };
}
