"use client";
import { useState } from "react";
import { ArrowUpRight, Download, FileText, Play } from "lucide-react";
import {
  dossiers,
  projectOrder,
  projectCovers,
  results,
  publishedWork,
  presentation,
  redditPosts,
  projects,
  projectSlides,
  profile,
  nykaaPitchDeckUrl,
  creativeSamples,
} from "../data";
import Modal from "./Modal";

type FileEntry = (typeof dossiers)[number];
export function Dossier({ study }: { study: FileEntry }) {
  const [slide, turn] = useState(0),
    [open, show] = useState(false);
  const publications =
    study.slug === "grafiti" || study.slug === "nykaa"
      ? []
      : publishedWork[study.slug];
  return (
    <div className="dossier">
      <dl>
        {[
          ...("role" in study
            ? [
                ["Role", study.role],
                ["The brand", study.context],
                ["Challenge", study.challenge],
              ]
            : [["Challenge", study.context]]),
          ["Research", study.research],
          ["Strategy", study.strategy],
          [
            study.slug === "nykaa" ? "Execution" : "My contribution",
            study.approach.join(" "),
          ],
          ["Deliverables", study.deliverables],
          [
            study.slug === "nykaa" || study.slug === "traction-layer"
              ? "Outcome"
              : "Impact",
            study.outcome,
          ],
        ].map(([title, detail]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
      <div className="samples">
        <h3>{study.slug === "grafiti" ? "Reddit posts" : "Work samples"}</h3>
        {publications.length > 0 && (
          <div className="publications">
            <small>
              {study.slug === "orvana" ? "Instagram" : "LinkedIn newsletters"}
            </small>
            {publications.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">
                {label}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            ))}
          </div>
        )}
        {study.slug !== "nykaa" && (
          <a
            href={
              presentation.pdf + "#page=" + presentation.chapters[study.slug]
            }
            target="_blank"
            rel="noreferrer"
          >
            <FileText />
            View project slides
          </a>
        )}
        {study.slug === "grafiti" &&
          redditPosts.map((post) => (
            <div className="prompt" key={post.angle}>
              <small>{post.angle}</small>
              <q>{post.question}</q>
              <strong>
                {post.views} views · {post.comments} comments
              </strong>
            </div>
          ))}
        {study.slug === "nykaa" ? (
          <>
            <a href={creativeSamples[0].image} target="_blank" rel="noreferrer">
              <img
                src={creativeSamples[0].image}
                alt="Make Your Own Divine campaign concept"
                loading="lazy"
              />
            </a>
            <button
              className="secondary"
              onClick={() => {
                turn(0);
                show(true);
              }}
            >
              <FileText />
              View pitch deck
            </button>
            <a href={nykaaPitchDeckUrl} download>
              <Download />
              Download PPTX · 9 MB
            </a>
            <Modal
              open={open}
              onClose={() => show(false)}
              title="Nykaa · Concept overview"
              maxWidth="max-w-xl"
            >
              <div aria-live="polite">
                <p className="micro">0{slide + 1} / 03</p>
                <h3>{projectSlides[slide].title}</h3>
                <p>{projectSlides[slide].body}</p>
                <p className="gold">{projectSlides[slide].metric}</p>
              </div>
              <div className="actions">
                <button disabled={!slide} onClick={() => turn(slide - 1)}>
                  Previous slide
                </button>
                <button
                  disabled={slide === projectSlides.length - 1}
                  onClick={() => turn(slide + 1)}
                >
                  Next slide
                </button>
              </div>
              <a href={nykaaPitchDeckUrl} download>
                Download full presentation
              </a>
            </Modal>
          </>
        ) : study.slug === "orvana" ? (
          <>
            <video
              id="reel"
              controls
              playsInline
              preload="none"
              poster={creativeSamples[4].image}
              src={profile.reel}
              aria-label="Orvana sample sale reel"
            />
            <a href="#creative">
              <Play />
              Campaign stills
            </a>
            <a href={projects[1].href}>
              Shopify store{" "}
              <ArrowUpRight size={16} className="inline-block" aria-hidden />
            </a>
            <a href={projects[1].secondaryHref}>
              Instagram{" "}
              <ArrowUpRight size={16} className="inline-block" aria-hidden />
            </a>
          </>
        ) : (
          <>
            <a href="#creative">
              View gallery <ArrowUpRight />
            </a>
            {study.slug === "traction-layer" && (
              <a href="https://www.tractionlayer.ai/">
                Traction Layer website <ArrowUpRight />
              </a>
            )}
            {study.slug === "ziply" && (
              <a href="https://ziply.ai/">
                Ziply website <ArrowUpRight />
              </a>
            )}
            <a href="/#reports">
              Strategy notes{" "}
              <ArrowUpRight size={16} className="inline-block" aria-hidden />
            </a>
          </>
        )}
      </div>
    </div>
  );
}
export default function Archive() {
  const [filter, set] = useState("All");
  const items = projectOrder
    .map((slug) => dossiers.find((x) => x.slug === slug)!)
    .filter((x) => filter === "All" || x.group === filter);
  return (
    <div id="case-studies">
      <div className="filters" role="group" aria-label="Filter projects">
        {["All", ...new Set(dossiers.map((x) => x.group))].map((x) => (
          <button key={x} aria-pressed={filter === x} onClick={() => set(x)}>
            {x}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {items.length} projects
      </p>
      <div className="project-grid">
        {items.map(({ slug, brand, category, title }) => (
          <article key={slug} id={"case-" + slug}>
            <a href={"/work/" + slug}>
              <div className={"cover cover-" + slug} aria-hidden="true">
                {slug === "grafiti" ? (
                  <div>
                    <small>r/AskStatistics</small>
                    <strong>
                      {
                        results.find((result) => result.slug === "grafiti")
                          ?.display
                      }
                    </strong>
                    <span>Organic views across two posts</span>
                  </div>
                ) : (
                  projectCovers[slug].map((src) => (
                    <img key={src} src={src} loading="lazy" alt="" />
                  ))
                )}
              </div>
              <div className="project-caption">
                <small>{category}</small>
                <h3>
                  {brand}
                  <ArrowUpRight aria-hidden="true" />
                </h3>
                <p>{title}</p>
              </div>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
