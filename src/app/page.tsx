import { ArrowUpRight, Download, Mail, Linkedin } from "lucide-react";
import { profile, presentation, modules, reports } from "@/data";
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
  return (
    <>
      <InteractiveShell>
        <section className="frame module" id="about">
          <Heading id="about" />
          <div className="profile">
            <Portrait />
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
      </InteractiveShell>
      <footer className="frame">
        <span>
          {profile.name} / {profile.tagline}
        </span>
        <a href="#main">Back to top ↑</a>
      </footer>
    </>
  );
}
