import gsap from "gsap";
export function animateSkills() {
  const tools = document.querySelector<HTMLElement>("#tools");
  const toolTabs = document.querySelectorAll<HTMLElement>(
    "#tools .filters button",
  );
  const toolPanel = document.querySelector<HTMLElement>("#tools .network");
  const toolTitle = document.querySelector<HTMLElement>("#tools .network h3");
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
}
