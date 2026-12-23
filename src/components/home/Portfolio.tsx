"use client";
import { useState, useEffect } from "react";

import {
  ArrowUpRight,
  Download,
  Mail,
  Linkedin,
  RefreshCw,
} from "lucide-react";
import Console, { Boot } from "../ui/Console";
import Hero from "./Hero";
import Gallery from "../projects/Gallery";
import ProjectGrid from "../projects/ProjectGrid";
import Modal from "../ui/Modal";
import CareerTimeline from "./CareerTimeline";
import {
  profile,
  presentation,
  modules,
  reports,
  arsenal,
  profileImage,
  doodleImage,
} from "../../data";

function Heading({ id }: { id: (typeof modules)[number][0] }) {
  const name = modules.find(([key]) => key === id)?.[1];
  return (
    <div className="heading">
      <h2>{name}</h2>
      <span aria-hidden="true" />
    </div>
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
        <Hero launch={() => launch(true)} resume={() => show(true)} />
        <section className="frame module" id="about">
          <Heading id="about" />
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
          <CareerTimeline />
        </section>
        <section className="frame module" id="projects">
          <Heading id="projects" />
          <ProjectGrid />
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
          <Gallery />
        </section>
        <section className="frame module" id="reports">
          <Heading id="reports" />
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
        </section>
        <section className="frame module" id="tools">
          <Heading id="tools" />
          <Arsenal />
        </section>
        <section className="frame module" id="contact">
          <Heading id="contact" />
          <p>{profile.invitation}</p>
          <div className="actions">
            <a
              className="primary"
              href={
                "mailto:" + profile.email + "?subject=Marketing%20opportunity"
              }
            >
              <Mail />
              Hire me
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
          {profile.name} / {profile.tagline}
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
