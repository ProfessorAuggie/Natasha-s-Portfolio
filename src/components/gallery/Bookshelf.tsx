"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { workSamples } from "@/data";
import Modal from "@/components/ui/Modal";

const works = workSamples.filter((sample) => sample.href);

export default function Bookshelf() {
  const [open, show] = useState(false);
  return (
    <>
      <button
        className="secondary ig-trigger"
        aria-haspopup="dialog"
        onClick={() => show(true)}
      >
        <BookOpen size={17} aria-hidden /> Bookshelf
      </button>
      <Modal
        title="Content bookshelf"
        open={open}
        onClose={() => show(false)}
        maxWidth="max-w-3xl"
      >
        <div className="bookshelf">
          {works.map(({ href, title, format }, index) => (
            <a key={title} href={href} target="_blank" rel="noreferrer">
              <small>
                {String(index + 1).padStart(2, "0")} / {format}
              </small>
              <strong>{title}</strong>
              <span>
                {href?.endsWith(".pdf") ? "Read PDF" : "Read on LinkedIn"} ↗
              </span>
            </a>
          ))}
        </div>
      </Modal>
    </>
  );
}
