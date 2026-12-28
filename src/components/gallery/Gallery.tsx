"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Heart,
  MessageCircle,
  Play,
  Send,
  Smartphone,
  ZoomIn,
} from "lucide-react";
import { workSamples, nykaaPitchDeckUrl, orvanaInstagram } from "@/data";
import { useSwipe } from "@/hooks/useSwipe";
import { usePaperTurn } from "./usePaperTurn";
import Bookshelf from "./Bookshelf";
import FeaturedWork from "./FeaturedWork";
import OrvanaInstagram from "./OrvanaInstagram";
import { Reveal } from "@/components/motion/Reveal";
import Modal from "@/components/ui/Modal";

export default function Gallery({ slug }: { slug?: string }) {
  const samples = slug
    ? workSamples.filter((sample) => sample.slug === slug && !sample.video)
    : workSamples;
  const formats = [...new Set(samples.map((item) => item.format))];
  const filters = [...(slug ? [] : ["Featured"]), "All samples", ...formats];
  const [filter, choose] = useState(slug ? "All samples" : "Featured");
  const [index, setIndex] = useState<number | null>(null);
  const [igOpen, setIgOpen] = useState(false);
  const items = samples.filter((item) =>
    filter === "Featured"
      ? item.featured
      : filter === "All samples" || item.format === filter,
  );
  const [featured, setFeatured] = useState(0);
  const isFeatured = filter === "Featured";
  const preview = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (index !== null) preview.current?.closest("dialog")?.scrollTo(0, 0);
  }, [index]);
  const active = index === null ? null : items[index];
  const { flip, sheet, reset } = usePaperTurn();
  const swipe = useSwipe(move);
  function move(offset: number) {
    if (index === null || items.length < 2) return;
    flip(items[index], offset);
    const next = (index + offset + items.length) % items.length;
    setIndex(next);
    if (isFeatured) setFeatured(next);
  }
  const content = (
    <>
      <div className="gallery-header">
        {slug ? (
          <h2>
            {slug === "grafiti"
              ? "Reddit posts and results"
              : "Project gallery"}
          </h2>
        ) : (
          <h2>Work samples</h2>
        )}
        <div className="gallery-controls">
          {!slug && <Bookshelf />}
          {!slug && (
            <button
              type="button"
              className="secondary ig-trigger"
              onClick={() => setIgOpen(true)}
            >
              <Smartphone size={17} aria-hidden="true" />
              Orvana Instagram
            </button>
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
      </div>
      <p className="sr-only" role="status">
        {items.length} samples
      </p>
      {isFeatured ? (
        <FeaturedWork
          items={items}
          selected={featured}
          select={setFeatured}
          open={() => setIndex(featured)}
        />
      ) : slug === "orvana" ? (
        <div className="gallery ig-feed-gallery">
          {items.map(({ title, image }, i) => {
            const label = title.replace(/^[^·]+ · /, "");
            const isScreenshot = image === "/images/orvana-1.jpeg";
            return (
              <button
                key={title}
                type="button"
                className="ig-post-card"
                onClick={() => setIndex(i)}
                aria-haspopup="dialog"
              >
                <span className="ig-card-head">
                  <img
                    src={orvanaInstagram.logo}
                    alt=""
                    className="ig-card-avatar"
                  />
                  <span className="ig-card-user">
                    <strong>@{orvanaInstagram.username}</strong>
                    <small>Instagram</small>
                  </span>
                  <ZoomIn size={16} aria-hidden="true" />
                </span>
                <span className="ig-card-media">
                  {image &&
                    (isScreenshot ? (
                      <span
                        className="ig-crop-bg"
                        aria-hidden="true"
                        style={{ backgroundImage: `url("${image}")` }}
                      />
                    ) : (
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(max-width: 550px) 90vw, (max-width: 800px) 44vw, (max-width: 1500px) 29vw, 430px"
                        style={{ objectFit: "cover" }}
                      />
                    ))}
                </span>
                <span className="ig-card-icons" aria-hidden="true">
                  <Heart size={19} />
                  <MessageCircle size={19} />
                  <Send size={19} />
                  <Bookmark size={19} className="ig-card-save" />
                </span>
                <span className="ig-card-caption">
                  <strong>@{orvanaInstagram.username}</strong> {label}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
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
      )}
    </>
  );
  return (
    <section id="creative" className={slug ? undefined : "frame module"}>
      {slug ? content : <Reveal>{content}</Reveal>}
      <Modal
        title="Orvana · Instagram preview"
        open={igOpen}
        onClose={() => setIgOpen(false)}
        maxWidth="max-w-lg"
      >
        <OrvanaInstagram compact />
      </Modal>
      <Modal
        title="Work samples"
        onKeyDown={(event) => {
          if (event.target instanceof HTMLVideoElement) return;
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        open={!!active}
        onClose={() => {
          reset();
          setIndex(null);
        }}
        maxWidth="max-w-3xl"
      >
        {active && index !== null && (
          <>
            <div ref={preview} aria-live="polite" className="sample-view">
              <small>
                {index + 1} / {items.length} · {active.format}
              </small>
              <h3>{active.title}</h3>
              <div className="sample-media" {...(active.video ? {} : swipe)}>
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
                      {active.post.views} views · {active.post.comments}{" "}
                      comments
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
                {sheet}
              </div>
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
                  <button onClick={() => move(-1)}>Previous sample</button>
                  <button onClick={() => move(1)}>Next sample</button>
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
    </section>
  );
}
