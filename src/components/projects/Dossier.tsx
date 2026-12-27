"use client";
import { useState } from "react";
import { ArrowUpRight, Download, FileText, Play } from "lucide-react";
import {
  dossiers,
  publishedWork,
  presentation,
  orvanaLinks,
  projectSlides,
  profile,
  nykaaPitchDeckUrl,
  nykaaCampaign,
  orvanaReel,
} from "@/data";
import Modal from "../ui/Modal";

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
          <div
            key={title}
            id={"step-" + title.toLowerCase().replaceAll(" ", "-")}
            tabIndex={-1}
          >
            <dt>{title}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
      <div className="samples">
        <h3>{study.slug === "grafiti" ? "Project links" : "Work samples"}</h3>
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
        <a
          href={presentation.pdf + "#page=" + presentation.chapters[study.slug]}
          target="_blank"
          rel="noreferrer"
        >
          <FileText />
          View project slides
        </a>
        {study.slug === "nykaa" ? (
          <>
            <a href={nykaaCampaign.image} target="_blank" rel="noreferrer">
              <img
                src={nykaaCampaign.image}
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
                <p className="sample-stats">{projectSlides[slide].metric}</p>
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
              poster={orvanaReel.image}
              src={profile.reel}
              aria-label={orvanaReel.title}
            />
            <a href="#creative">
              <Play />
              Campaign stills
            </a>
            <a href={orvanaLinks.store}>
              Shopify store{" "}
              <ArrowUpRight size={16} className="inline-block" aria-hidden />
            </a>
            <a href={orvanaLinks.instagram}>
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
