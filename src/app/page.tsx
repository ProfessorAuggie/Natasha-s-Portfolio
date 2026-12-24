import { readFileSync } from "node:fs";
import path from "node:path";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  Mail,
  Linkedin,
} from "lucide-react";
import { profile, presentation, modules, reports } from "@/data";
import { Time } from "@/components/ui/Console";
import InteractiveShell from "@/components/home/InteractiveShell";
import Portrait from "@/components/home/Portrait";
import CareerTimeline from "@/components/home/CareerTimeline";
import Skills from "@/components/home/Skills";
import Gallery from "@/components/projects/Gallery";
import ProjectGrid from "@/components/projects/ProjectGrid";

export const metadata = { alternates: { canonical: "/" } };

function Heading({ id }: { id: (typeof modules)[number][0] }) {
  const name = modules.find(([key]) => key === id)?.[1];
  return (
    <div className="heading">
      <h2>{name}</h2>
      <span aria-hidden="true" />
    </div>
  );
}

export default function HomePage() {
  // Only the checked-in Pandoc output from our own LaTeX source is used here.
  const preview = readFileSync(
    path.join(process.cwd(), "resume/preview.html"),
    "utf8",
  );
  return (
    <>
      <InteractiveShell
        resumePreview={
          <article
            className="resume-sheet"
            aria-label="Résumé preview"
            dangerouslySetInnerHTML={{ __html: preview }}
          />
        }
      >
        <section className="frame module" id="about">
          <Heading id="about" />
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
          <CareerTimeline />
        </section>
        <section className="frame module" id="projects">
          <Heading id="projects" />
          <ProjectGrid />
          <div className="deck-links">
            <div>
              <small>Selected client work · 25 slides</small>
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
          <Gallery />
        </section>
        <section className="frame module" id="reports">
          <Heading id="reports" />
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
        </section>
        <section className="frame module" id="tools">
          <Heading id="tools" />
          <Skills />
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
              Email me
            </a>
            <a className="secondary" href={profile.linkedin}>
              <Linkedin />
              LinkedIn
            </a>
            <a className="secondary" href={profile.resume} download>
              <Download />
              Download résumé
            </a>
          </div>
        </section>
      </InteractiveShell>
      <footer className="frame">
        <a href={"mailto:" + profile.email}>{profile.email}</a>
        <span>
          {profile.location} · <Time />
        </span>
        <a href="#main">Back to top ↑</a>
      </footer>
    </>
  );
}
