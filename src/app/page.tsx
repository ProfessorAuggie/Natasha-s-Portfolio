import { readFileSync } from "node:fs";
import path from "node:path";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  Mail,
  Linkedin,
} from "lucide-react";
import { profile, profileImage, presentation, modules, reports } from "@/data";
import { EmailLink } from "@/components/ui/Email";
import { Time } from "@/components/ui/Console";
import { Reveal } from "@/components/ui/Motion";
import InteractiveShell from "@/components/home/InteractiveShell";
import { Letter } from "@/components/home/Ink";
import Portrait from "@/components/home/Portrait";
import CareerTimeline from "@/components/home/CareerTimeline";
import Skills from "@/components/home/Skills";
import Gallery from "@/components/projects/Gallery";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { portfolioMetadata } from "../../portfolio link preview/metadata";

export const metadata = portfolioMetadata;

function Heading({ id }: { id: (typeof modules)[number][0] }) {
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

export default function HomePage() {
  // Only the checked-in Pandoc output from our own LaTeX source is used here.
  const preview = readFileSync(
    path.join(process.cwd(), "resume/preview.html"),
    "utf8",
  );
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: profile.site,
            mainEntity: {
              "@type": "Person",
              name: profile.name,
              jobTitle: profile.role,
              description: profile.description,
              image: profile.site + profileImage,
              sameAs: [profile.linkedin],
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <InteractiveShell
        resumePreview={
          <article
            className="resume-sheet"
            aria-label="Résumé preview"
            dangerouslySetInnerHTML={{ __html: preview }}
          />
        }
      >
        <section className="frame module" id="projects">
          <Reveal>
            <Heading id="projects" />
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
          </Reveal>
        </section>
        <section className="frame module" id="about">
          <Reveal>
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
          </Reveal>
        </section>
        <Gallery />
        <section className="frame module" id="experience">
          <Reveal>
            <Heading id="experience" />
            <CareerTimeline />
          </Reveal>
        </section>
        <section className="frame module" id="reports">
          <Reveal>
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
          </Reveal>
        </section>
        <section className="frame module" id="tools">
          <Reveal>
            <Heading id="tools" />
            <Skills />
          </Reveal>
        </section>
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
      </InteractiveShell>
      <footer className="frame">
        <span>
          {profile.location} · <Time />
        </span>
        <a href="#main">Back to top ↑</a>
      </footer>
    </>
  );
}
