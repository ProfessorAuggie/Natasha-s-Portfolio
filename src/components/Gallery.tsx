import { useState } from "react";
import { ArrowUpRight, Play, ZoomIn } from "lucide-react";
import { workSamples, nykaaPitchDeckUrl } from "../data";
import Modal from "./Modal";

const filters = [
  "Featured",
  "All samples",
  ...new Set(workSamples.map((item) => item.format)),
];

export default function Gallery() {
  const [filter, choose] = useState("Featured");
  const [index, setIndex] = useState<number | null>(null);
  const items = workSamples.filter((item) =>
    filter === "Featured"
      ? item.featured
      : filter === "All samples" || item.format === filter,
  );
  const active = index === null ? null : items[index];
  return (
    <div id="creative">
      <h3>Work samples</h3>
      <div className="filters" role="group" aria-label="Filter work samples">
        {filters.map((label) => (
          <button
            key={label}
            aria-pressed={filter === label}
            onClick={() => choose(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {items.length} samples
      </p>
      <div className="gallery">
        {items.map(({ title, format, image, post, video }, i) => (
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
                <img src={image} alt="" loading="lazy" />
              )}
              {video && <Play aria-hidden="true" />}
            </span>
            <small>{format}</small>
            <span className="sample-label">
              {title}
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
            <div aria-live="polite" className="sample-view">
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
                <a href={active.image} target="_blank" rel="noreferrer">
                  <img
                    src={active.image}
                    alt={active.title + " · Open original image"}
                  />
                </a>
              )}
            </div>
            <div className="actions">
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
              <a href={"/work/" + active.slug}>
                Case study <ArrowUpRight size={16} />
              </a>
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
