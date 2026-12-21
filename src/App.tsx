"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Download,
  Mail,
  Linkedin,
  RefreshCw,
  ScanLine,
  ChevronDown,
} from "lucide-react";
import Console, { Boot } from "./components/Console";
import Reactor from "./components/Reactor";
import Archive from "./components/Archive";
import Modal from "./components/Modal";
import TimelineItem from "./components/TimelineItem";
import WritingSample from "./components/WritingSample";
import {
  profile,
  presentation,
  modules,
  results,
  experience,
  engine,
  reports,
  arsenal,
  creativeSamples,
  profileImage,
  doodleImage,
} from "./data";

function Heading({ n }: { n: number }) {
  const [, name] = modules[n - 1];
  return (
    <div className="heading">
      <span className="micro">MOD / 0{n}</span>
      <h2>{name}</h2>
      <span aria-hidden="true" />
    </div>
  );
}
function Impact() {
  const reduced = useReducedMotion();
  return (
    <section id="impact" className="frame" aria-label="Reported performance">
      <header className="micro">
        <span>Performance log</span>Reported results
      </header>
      {results.map(({ brand, slug, display, unit, value, baseline }) => (
        <a key={unit} href={"/work/" + slug}>
          <span className="micro">
            {brand}
            <ArrowUpRight size={16} />
          </span>
          <motion.strong
            initial={false}
            whileInView={reduced ? {} : { opacity: [0.4, 1], y: [5, 0] }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            {display}
          </motion.strong>
          <span>{unit}</span>
          {baseline ? (
            <div
              className="bars"
              role="img"
              aria-label={`From about ${baseline} to ${display} followers`}
            >
              {[baseline, value].map((num) => (
                <motion.i
                  key={num}
                  initial={{ scaleX: reduced ? 1 : 0 }}
                  whileInView={{ scaleX: num / value }}
                  viewport={{ once: true }}
                  transition={{ duration: reduced ? 0 : 0.9 }}
                />
              ))}
            </div>
          ) : (
            <span className="wave" aria-hidden />
          )}
        </a>
      ))}
      <p>{profile.measurement}</p>
    </section>
  );
}
function Arsenal() {
  const [active, set] = useState(0);
  return (
    <div className="arsenal">
      <div className="filters">
        {arsenal.map(([name], i) => (
          <button key={name} aria-pressed={active === i} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <div key={active} className="network" aria-live="polite">
        <h3>{arsenal[active][1]}</h3>
        <ul>
          {arsenal[active].slice(2).map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
function Intro({ launch, resume }: { launch: () => void; resume: () => void }) {
  const area = useRef<HTMLElement>(null);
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
          <b>{profile.name}</b>
          <span /> {profile.role}
        </p>
        <h1>
          {profile.headline[0]}
          <br />
          <em>{profile.headline[1]}</em>
        </h1>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a className="primary" href="#projects">
            Explore work <ArrowDown />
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
      <div className="machine">
        <button
          aria-label="Activate reactor and open commands"
          className="core"
          onClick={launch}
        >
          <Reactor />
        </button>
        <span className="mark top">ARC / 01</span>
        <span className="mark bottom">CORE ACTIVE</span>
        <button className="activate" onClick={launch}>
          <ScanLine size={16} /> Activate core
        </button>
      </div>
    </section>
  );
}
export default function Portfolio() {
  const [consoleOpen, launch] = useState(false),
    [resume, show] = useState(false),
    [draw, toggle] = useState(false);
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      ".primary,.secondary",
    );
    function move(e: PointerEvent) {
      if (
        e.pointerType !== "mouse" ||
        matchMedia("(prefers-reduced-motion:reduce)").matches ||
        document.documentElement.classList.contains("paused")
      )
        return;
      const el = e.currentTarget as HTMLElement;
      const b = el.getBoundingClientRect();
      el.style.translate =
        (e.clientX - b.left - b.width / 2) * 0.055 +
        "px " +
        (e.clientY - b.top - b.height / 2) * 0.1 +
        "px";
    }
    function reset(e: PointerEvent) {
      (e.currentTarget as HTMLElement).style.translate = "";
    }
    targets.forEach((el) => {
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", reset);
    });
    return () =>
      targets.forEach((el) => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", reset);
      });
  }, []);
  return (
    <>
      <Boot />
      <Console open={consoleOpen} onOpen={launch} />
      <main id="main">
        <Intro launch={() => launch(true)} resume={() => show(true)} />
        <Impact />
        <section className="frame module" id="about">
          <Heading n={1} />
          <div className="profile">
            <figure>
              <img
                alt={draw ? "Illustration of " + profile.name : profile.name}
                loading="lazy"
                src={draw ? doodleImage : profileImage}
              />
              <button onClick={() => toggle(!draw)}>
                <RefreshCw size={14} />
                {draw ? "View portrait" : "View doodle"}
              </button>
            </figure>
            <div>
              <p className="micro">
                {profile.location} / {profile.role}
              </p>
              <h3>{profile.name}</h3>
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <blockquote>{profile.philosophy}</blockquote>
              {profile.education.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div id="experience">
            <h3>Career timeline</h3>
            {experience.map((item, i) => (
              <TimelineItem item={item} index={i} key={item.role} />
            ))}
          </div>
        </section>
        <section className="frame module" id="strengths">
          <Heading n={2} />
          {engine.map(([name, subjects, detail, slug], i) => (
            <details className="expertise" key={name} open={i === 0}>
              <summary>
                <b>{name}</b>
                <span>{subjects}</span>
                <ChevronDown />
              </summary>
              <p>{detail}</p>
              <a href={"/work/" + slug}>
                Related case study{" "}
                <ArrowUpRight size={16} className="inline-block" aria-hidden />
              </a>
            </details>
          ))}
        </section>
        <section className="frame module" id="projects">
          <Heading n={3} />
          <div className="deck-links">
            <div>
              <small>Portfolio briefing / 25 slides</small>
              <h3>Four projects, from brief to results.</h3>
            </div>
            <div className="actions">
              <a
                href={presentation.pdf}
                className="primary"
                target="_blank"
                rel="noreferrer"
              >
                View PDF <ArrowUpRight />
              </a>
              <a className="secondary" href={presentation.pptx} download>
                PowerPoint <Download />
              </a>
            </div>
          </div>
          <Archive />
          <div id="creative">
            <h3>Creative archive</h3>
            <div className="gallery">
              {creativeSamples.map(({ image, title, category }) => (
                <a key={image} target="_blank" rel="noreferrer" href={image}>
                  <img src={image} alt={title} loading="lazy" />
                  <small>{category}</small>
                  {title}{" "}
                  <ArrowUpRight
                    size={16}
                    className="inline-block"
                    aria-hidden
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="frame module" id="reports">
          <Heading n={4} />
          <div className="reports">
            {reports.map(([kind, title, source, copy, slug]) => (
              <article key={kind}>
                <span className="micro">{kind}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <a href={"/work/" + slug}>
                  {source}{" "}
                  <ArrowUpRight
                    size={16}
                    className="inline-block"
                    aria-hidden
                  />
                </a>
              </article>
            ))}
          </div>
          <WritingSample />
        </section>
        <section className="frame module" id="tools">
          <Heading n={5} />
          <Arsenal />
        </section>
        <section className="frame module" id="contact">
          <Heading n={6} />
          <p>{profile.invitation}</p>
          <div className="actions">
            <a
              className="primary"
              href={
                "mailto:" + profile.email + "?subject=Marketing%20opportunity"
              }
            >
              <Mail />
              Hire Natasha
            </a>
            <a className="secondary" href={profile.linkedin}>
              <Linkedin />
              LinkedIn
            </a>
            <a className="secondary" href={presentation.pdf} download>
              <Download />
              Portfolio PDF
            </a>
            <a className="secondary" href={profile.resume} download>
              <Download />
              Download résumé
            </a>
          </div>
          <a href={"mailto:" + profile.email}>{profile.email}</a>
        </section>
      </main>
      <footer className="frame">
        <span>
          {profile.system} / {profile.tagline}
        </span>
        <a href="#main">Back to top ↑</a>
      </footer>
      <Modal
        title={profile.name + " / Résumé"}
        open={resume}
        onClose={() => show(false)}
        maxWidth="max-w-4xl"
      >
        <div className="actions">
          <a href={profile.resume} download>
            <Download /> Download PDF
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Open in new tab{" "}
            <ArrowUpRight size={16} className="inline-block" aria-hidden />
          </a>
        </div>
        <iframe
          title="Resume preview"
          className="w-full h-[60vh] mt-4"
          src={profile.resume}
        />
      </Modal>
    </>
  );
}
