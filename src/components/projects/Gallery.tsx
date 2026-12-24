"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, Play, ZoomIn } from "lucide-react";
import { workSamples, nykaaPitchDeckUrl } from "@/data";
import Modal from "../ui/Modal";

export default function Gallery({ slug }: { slug?: string }) {
  const samples = slug
    ? workSamples.filter((sample) => sample.slug === slug && !sample.video)
    : workSamples;
  const formats = [...new Set(samples.map((item) => item.format))];
  const filters = [...(slug ? [] : ["Featured"]), "All samples", ...formats];
  const [filter, choose] = useState(slug ? "All samples" : "Featured");
  const [index, setIndex] = useState<number | null>(null);
  const items = samples.filter((item) =>
    filter === "Featured"
      ? item.featured
      : filter === "All samples" || item.format === filter,
  );
  const preview = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (index !== null) preview.current?.closest("dialog")?.scrollTo(0, 0);
  }, [index]);
  const active = index === null ? null : items[index];
  return (
    <div id="creative">
      <div className="gallery-header">
        {slug ? (
          <h2>
            {slug === "grafiti"
              ? "Reddit posts and results"
              : "Project gallery"}
          </h2>
        ) : (
          <h3>Work samples</h3>
        )}
        {formats.length > 1 && samples.length > 3 && (
          <select
            aria-label="Filter work samples"
            value={filter}
            onChange={(event) => choose(event.target.value)}
          >
            {filters.map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        )}
      </div>
      <p className="sr-only" role="status">
        {items.length} samples
      </p>
      <div className="gallery">
        {items.map(({ title, format, image, post, video, href }, i) => (
          <button
            key={title}
            onClick={() => setIndex(i)}
            aria-haspopup="dialog"
          >
            <span className="sample-art">
              {post ? (
                <span>
                  <q>{post.question}</q>
                  <small>
                    {post.views} views · {post.comments} comments
                  </small>
                </span>
              ) : (
                image && (
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 550px) 90vw, (max-width: 800px) 44vw, (max-width: 1500px) 29vw, 430px"
                  />
                )
              )}
              {video && <Play aria-hidden="true" />}
            </span>
            <small>
              {format}
              {href?.endsWith(".pdf") ? " · PDF" : ""}
            </small>
            <span className="sample-label">
              {slug ? title.replace(/^[^·]+ · /, "") : title}
              <ZoomIn size={18} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      <Modal
        title="Work samples"
        open={!!active}
        onClose={() => setIndex(null)}
        maxWidth="max-w-3xl"
      >
        {active && index !== null && (
          <>
            <div ref={preview} aria-live="polite" className="sample-view">
              <small>
                {index + 1} / {items.length} · {active.format}
              </small>
              <h3>{active.title}</h3>
              {active.video ? (
                <video
                  controls
                  playsInline
                  src={active.video}
                  poster={active.image}
                  aria-label={active.title}
                />
              ) : active.post ? (
                <blockquote>
                  <q>{active.post.question}</q>
                  <p>
                    {active.post.views} views · {active.post.comments} comments
                  </p>
                </blockquote>
              ) : (
                <a
                  href={active.href ?? active.image}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={active.image} alt={active.title} />
                </a>
              )}
              {active.stats && <p className="sample-stats">{active.stats}</p>}
              {active.result && (
                <a href={active.result} target="_blank" rel="noreferrer">
                  <img
                    src={active.result}
                    alt="Open full analytics screenshot"
                  />
                </a>
              )}
            </div>
            <div className="actions">
              {active.href && (
                <a target="_blank" rel="noreferrer" href={active.href}>
                  {active.format === "Newsletters"
                    ? "Read on LinkedIn"
                    : "Open PDF"}
                  <ArrowUpRight size={16} />
                </a>
              )}
              {items.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setIndex((index + items.length - 1) % items.length)
                    }
                  >
                    Previous sample
                  </button>
                  <button onClick={() => setIndex((index + 1) % items.length)}>
                    Next sample
                  </button>
                </>
              )}
              {!slug && (
                <a href={"/work/" + active.slug}>
                  Case study <ArrowUpRight size={16} />
                </a>
              )}
              {active.slug === "nykaa" && (
                <a href={nykaaPitchDeckUrl} download>
                  Download concept deck
                </a>
              )}
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
