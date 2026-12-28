import gsap from "gsap";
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

export function revealHeadings() {
  const restorers: (() => void)[] = [];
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
  return () => restorers.forEach((restore) => restore());
}
