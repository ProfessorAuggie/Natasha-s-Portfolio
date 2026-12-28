"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  ZoomIn,
} from "lucide-react";
import { briefSizes, usePaperTurn } from "./usePaperTurn";
import type { WorkSample } from "@/data";

type Props = {
  items: WorkSample[];
  selected: number;
  select: (index: number) => void;
  open: () => void;
};

export default function FeaturedWork({ items, selected, select, open }: Props) {
  const item = items[selected];
  const touch = useRef<{ x: number; y: number; time: number } | null>(null);
  const { flip, sheet } = usePaperTurn(true);
  function choose(index: number, direction = index - selected) {
    flip(item, direction);
    select(index);
  }
  const step = (offset: number) =>
    choose((selected + offset + items.length) % items.length, offset);
  const position = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <div
      className="featured"
      role="region"
      aria-label="Featured work by marketing goal"
    >
      <div className="briefs">
        <h3>What’s the brief?</h3>
        <div className="goals" role="group" aria-label="Marketing goal">
          {items.map(({ featured, title }, i) => (
            <button
              key={title}
              aria-pressed={i === selected}
              onClick={() => choose(i)}
            >
              <span className="micro">{position(i)}</span>
              {featured?.goal}
              <ArrowRight size={18} aria-hidden />
            </button>
          ))}
        </div>
        <select
          aria-label="Choose a marketing goal"
          value={selected}
          onChange={(e) => choose(Number(e.target.value))}
        >
          {items.map(({ featured, title }, i) => (
            <option key={title} value={i}>
              {featured?.goal}
            </option>
          ))}
        </select>
      </div>
      <div
        className="showcase"
        onTouchStart={(e) => {
          const point = e.touches[0];
          touch.current =
            e.touches.length === 1
              ? { x: point.clientX, y: point.clientY, time: e.timeStamp }
              : null;
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={(e) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = e.changedTouches[0].clientX - start.x;
          const dy = e.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 2) {
            if (e.cancelable) e.preventDefault();
            step(dx < 0 ? 1 : -1);
          } else if (
            e.cancelable &&
            e.timeStamp - start.time < 450 &&
            Math.hypot(dx, dy) < 9 &&
            e.target instanceof Element &&
            e.target.closest(".showcase-art")
          ) {
            // A browser can suppress the first click after a fast swipe.
            // Handle a short, stationary tap once and leave scrolling to the browser.
            e.preventDefault();
            open();
          }
        }}
      >
        <div className="showcase-controls">
          <span className="micro">
            {position(selected)} / {position(items.length - 1)}
          </span>
          <button onClick={() => step(-1)} aria-label="Previous brief">
            <ArrowLeft size={19} aria-hidden />
          </button>
          <button onClick={() => step(1)} aria-label="Next brief">
            <ArrowRight size={19} aria-hidden />
          </button>
        </div>
        <div className="showcase-story" aria-live="polite" aria-atomic="true">
          <button
            className="showcase-art"
            aria-haspopup="dialog"
            onClick={open}
            aria-label={"Preview " + item.title}
          >
            <span className="brief-art" key={item.title}>
              {item.post ? (
                <q>{item.post.question}</q>
              ) : (
                item.image && (
                  <Image
                    src={item.image}
                    fill
                    sizes={briefSizes}
                    alt={item.title}
                  />
                )
              )}
            </span>
            {sheet}
            {item.video ? <Play aria-hidden /> : <ZoomIn aria-hidden />}
          </button>
          <div key={item.title} className="showcase-copy">
            <small>{item.format}</small>
            <h3>{item.title}</h3>
            <p>{item.featured?.decision}</p>
            <a href={"/work/" + item.slug}>
              Read case study <ArrowUpRight size={18} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
