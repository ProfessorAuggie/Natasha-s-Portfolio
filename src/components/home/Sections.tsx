import type { ReactNode } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  Mail,
  Linkedin,
} from "lucide-react";
import { profile, presentation, modules, reports } from "@/data";
import { EmailLink } from "@/components/ui/Email";
import { Reveal } from "@/components/motion/Reveal";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { Letter } from "./Ink";
import Portrait from "./Portrait";

type SectionId = (typeof modules)[number][0];
function Heading({ id }: { id: SectionId }) {
  const name = modules.find(([key]) => key === id)?.[1];
  return (
    <div className="heading">
      <h2>{name}</h2>
      <span aria-hidden="true">
        <svg viewBox="0 0 120 40" className="annotation">
          <path
            pathLength="1"
            d={
              id === "projects"
                ? "M6 5 Q50 34 110 16 M94 10 L112 16 L99 31"
                : id === "about"
                  ? "M95 5 C14 -1 0 32 61 33 C131 34 124 3 47 9"
                  : "M5 23 Q58 6 113 15 Q63 16 18 30"
            }
          />
        </svg>
      </span>
    </div>
  );
}

export function Section({
  id,
  children,
}: {
  id: SectionId;
  children: ReactNode;
}) {
  return (
    <section className="frame module" id={id}>
      <Reveal>
        <Heading id={id} />
        {children}
      </Reveal>
    </section>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <ProjectGrid />
      <div className="deck-links">
        <div>
          <small>
            {Object.keys(presentation.chapters).length} projects ·{" "}
            {presentation.slideCount} slides
          </small>
          <h3>Portfolio presentation</h3>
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
    </Section>
  );
}

export function About() {
  return (
    <Section id="about">
      <div className="profile">
        <Portrait />
        <div>
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h3 className="micro">Education</h3>
          {profile.education.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Insights() {
  return (
    <Section id="reports">
      <div className="disclosures">
        {reports.map(([kind, title, source, copy, slug]) => (
          <details key={kind}>
            <summary>
              <span className="micro">{kind}</span>
              <strong>{title}</strong>
              <ChevronDown size={21} aria-hidden />
            </summary>
            <div className="detail-body">
              <p>{copy}</p>
              <div className="detail-links">
                <a href={"/work/" + slug}>
                  {source}
                  <ArrowUpRight size={15} aria-hidden />
                </a>
              </div>
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <section className="frame module" id="contact">
      <Reveal>
        <div className="contact-layout">
          <div>
            <Heading id="contact" />
            <p>{profile.invitation}</p>
            <div className="actions">
              <EmailLink className="primary">
                <Mail aria-hidden />
                Email me
              </EmailLink>
              <a className="secondary" href={profile.linkedin}>
                <Linkedin />
                LinkedIn
              </a>
              <a className="secondary" href={profile.resume} download>
                <Download />
                Download résumé
              </a>
            </div>
          </div>
          <EmailLink
            className="contact-letter"
            aria-label="Let’s talk. Email Natasha"
          >
            <Letter />
          </EmailLink>
        </div>
      </Reveal>
    </section>
  );
}
