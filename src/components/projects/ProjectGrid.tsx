"use client";
import Link from "next/link";
import { Save, SavedProjects } from "./ReadingList";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, ScanEye, ArrowLeft, ArrowRight } from "lucide-react";
import {
  dossiers,
  projectCovers,
  projectOrder,
  results,
  redditPosts,
} from "@/data";
import Modal from "../ui/Modal";
import { useSwipe } from "../ui/useSwipe";

export default function ProjectGrid() {
  const [filter, set] = useState("All");
  const [preview, setPreview] = useState<number | null>(null);
  const items = projectOrder
    .map((slug) => dossiers.find((x) => x.slug === slug)!)
    .filter((x) => filter === "All" || x.group === filter);
  const active = preview === null ? null : items[preview];
  const story = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    story.current?.closest("dialog")?.scrollTo({ top: 0, behavior: "instant" });
  }, [preview]);
  useEffect(() => {
    if (viewportRef.current) viewportRef.current.scrollLeft = 0;
    if (barRef.current) barRef.current.style.transform = "scaleX(0)";
    window.dispatchEvent(new Event("portfolio:projects-filtered"));
  }, [filter]);
  function onMobileScroll() {
    const vp = viewportRef.current;
    const bar = barRef.current;
    if (!vp || !bar || matchMedia("(min-width: 800px)").matches) return;
    const max = vp.scrollWidth - vp.clientWidth;
    const ratio = max > 0 ? Math.min(1, Math.max(0, vp.scrollLeft / max)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  }
  function step(direction: number) {
    setPreview((current) =>
      current === null
        ? null
        : (current + direction + items.length) % items.length,
    );
  }
  const swipe = useSwipe(step);
  return (
    <div id="case-studies">
      <div className="filters" role="group" aria-label="Filter projects">
        {["All", ...new Set(dossiers.map((x) => x.group))].map((x) => (
          <button key={x} aria-pressed={filter === x} onClick={() => set(x)}>
            {x}
          </button>
        ))}
        <SavedProjects />
      </div>
      <p className="sr-only" aria-live="polite">
        {items.length} projects
      </p>
      <div
        className="projects-scroll-viewport"
        ref={viewportRef}
        onScroll={onMobileScroll}
      >
        <div className="project-grid projects-scroll-track" key={filter}>
          {items.map(({ slug, brand, category, title }, index) => (
            <article key={slug} id={"case-" + slug}>
              <Link href={"/work/" + slug}>
                <div className={"cover cover-" + slug} aria-hidden="true">
                  {slug === "grafiti" ? (
                    <div>
                      <small>r/AskStatistics</small>
                      <strong>{results[0].metrics[0].value}</strong>
                      <span>Organic views across two posts</span>
                    </div>
                  ) : (
                    projectCovers[slug].map((src) => (
                      <Image
                        width={320}
                        height={320}
                        sizes="(max-width: 650px) 40vw, (max-width: 960px) 21vw, (max-width: 1500px) 19vw, 280px"
                        key={src}
                        src={src}
                        loading="lazy"
                        alt=""
                      />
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
              </Link>
              <Save slug={slug} />
              <button
                className="quick-look"
                aria-label={"Quick look at " + brand}
                aria-haspopup="dialog"
                onClick={() => setPreview(index)}
              >
                <ScanEye size={17} aria-hidden /> Quick look
              </button>
            </article>
          ))}
        </div>
      </div>
      <div className="projects-progress" aria-hidden="true">
        <div className="projects-progress-bar" ref={barRef} />
      </div>
      <Modal
        title="Quick look"
        maxWidth="max-w-4xl"
        open={active !== null}
        onClose={() => setPreview(null)}
        onKeyDown={(event) => {
          if (
            event.altKey ||
            event.metaKey ||
            event.ctrlKey ||
            items.length === 1
          )
            return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            step(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
        toolbar={
          items.length > 1 ? (
            <div className="project-pager">
              <button aria-label="Previous project" onClick={() => step(-1)}>
                <ArrowLeft size={19} aria-hidden />
              </button>
              <span>
                {(preview ?? 0) + 1} / {items.length}
              </span>
              <button aria-label="Next project" onClick={() => step(1)}>
                <ArrowRight size={19} aria-hidden />
              </button>
            </div>
          ) : null
        }
      >
        {active && (
          <div
            className="quick-story"
            aria-live="polite"
            aria-atomic="true"
            {...swipe}
          >
            <div ref={story} className="quick-art" key={active.slug}>
              {active.slug === "grafiti" ? (
                <q>{redditPosts[1].question}</q>
              ) : (
                <Image
                  src={projectCovers[active.slug][0]}
                  alt={active.brand + " creative"}
                  width={520}
                  height={520}
                  sizes="(min-width: 760px) 370px, 75vw"
                />
              )}
            </div>
            <div>
              <small>{active.category}</small>
              <h3>{active.brand}</h3>
              <dl>
                <dt>The brief</dt>
                <dd>{active.brief}</dd>
                <dt>My approach</dt>
                <dd>{active.strategy}</dd>
                <dt>{active.slug === "nykaa" ? "Proposal" : "Outcome"}</dt>
                <dd>{active.highlight}</dd>
              </dl>
              <Link href={"/work/" + active.slug} className="primary">
                Read case study <ArrowUpRight size={19} aria-hidden />
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
