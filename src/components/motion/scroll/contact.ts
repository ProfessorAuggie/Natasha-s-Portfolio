import gsap from "gsap";
export function animateContact() {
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
}
