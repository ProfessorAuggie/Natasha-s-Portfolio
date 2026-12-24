import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ArrowRight } from "lucide-react";
import { profile, results } from "@/data";
import Reactor from "./Reactor";
function Impact() {
  const reduced = useReducedMotion();
  return (
    <section id="impact" aria-label="Achievements">
      <h2 className="sr-only">Achievements</h2>
      {results.map((result) => (
        <a key={result.slug} href={"/work/" + result.slug}>
          <span className="micro">
            {result.brand}
            <ArrowUpRight size={18} aria-hidden />
          </span>
          <div className="figures">
            {result.metrics.map(({ value, label }) => (
              <div key={label} className="figure">
                <motion.strong
                  initial={false}
                  whileInView={reduced ? {} : { opacity: [0.4, 1], y: [5, 0] }}
                  transition={{ duration: 0.55 }}
                  viewport={{ once: true }}
                >
                  {value}
                </motion.strong>
                <div>
                  {label}
                  {"detail" in result && <span>{result.detail}</span>}
                </div>
              </div>
            ))}
          </div>
        </a>
      ))}
    </section>
  );
}
export default function Hero({
  launch,
  resume,
}: {
  launch: () => void;
  resume: () => void;
}) {
  const area = useRef<HTMLElement>(null);
  useEffect(() => {
    const reactor = area.current?.querySelector(".machine");
    if (!reactor || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      reactor.classList.toggle("offscreen", !entry.isIntersecting);
    });
    observer.observe(reactor);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={area}
      className="hero frame"
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          document.documentElement.classList.contains("paused") ||
          matchMedia("(prefers-reduced-motion:reduce)").matches
        )
          return;
        const box = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width,
          y = (e.clientY - box.top) / box.height;
        const style = e.currentTarget.style;
        style.setProperty("--mx", x * 100 + "%");
        style.setProperty("--my", y * 100 + "%");
        style.setProperty("--dx", (x - 0.5) * 15 + "px");
        style.setProperty("--dy", (y - 0.5) * 15 + "px");
      }}
      onPointerLeave={() => area.current?.removeAttribute("style")}
    >
      <div className="intro">
        <p className="micro identity">
          <span /> {profile.role}
        </p>
        <h1>
          {profile.name.split(" ")[0]}{" "}
          <em>{profile.name.split(" ").slice(1).join(" ")}</em>
        </h1>
        <p className="pitch">{profile.headline}</p>
        <p className="specialties">{profile.specialties}</p>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a className="primary" href="#projects">
            View projects <ArrowDown />
          </a>
          <button className="secondary" onClick={resume}>
            View resume <ArrowUpRight />
          </button>
        </div>
        <a className="availability" href="#contact">
          <i /> {profile.availability} <span>/</span> Get in touch{" "}
          <ArrowRight size={15} />
        </a>
      </div>
      <Impact />
      <div className="machine">
        <button
          aria-label="Open navigation assistant"
          title="Open navigation assistant"
          className="core"
          onClick={launch}
        >
          <Reactor />
        </button>
      </div>
    </section>
  );
}
