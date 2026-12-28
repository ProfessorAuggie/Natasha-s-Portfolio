import gsap from "gsap";
export function animateHero() {
  const hero = document.querySelector<HTMLElement>(".hero");
  const heroHeading = document.querySelector<HTMLElement>(".hero h1");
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
}

// The illustration can move independently only in the two-column hero.
export function animateTypewriter() {
  const hero = document.querySelector<HTMLElement>(".hero");
  const heroCard = document.querySelector<HTMLElement>(".typewriter");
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
}

export function animateAbout() {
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
}

export function animateGallery() {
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
}

export function animateDisclosures() {
  for (const { selector, x, duration, stagger, start } of [
    {
      selector: "#experience .disclosures",
      x: -20,
      duration: 0.55,
      stagger: 0.09,
      start: "top 85%",
    },
    {
      selector: "#experience .compact-roles",
      x: -16,
      duration: 0.5,
      stagger: 0.07,
      start: "top 88%",
    },
    {
      selector: "#reports .disclosures",
      x: -20,
      duration: 0.55,
      stagger: 0.1,
      start: "top 85%",
    },
  ]) {
    const rows = document.querySelectorAll<HTMLElement>(selector + " details");
    if (!rows.length) continue;
    gsap.fromTo(
      rows,
      { opacity: 0.1, x },
      {
        opacity: 1,
        x: 0,
        duration,
        stagger,
        ease: "power2.out",
        scrollTrigger: { trigger: selector, start, once: true },
      },
    );
  }
}
