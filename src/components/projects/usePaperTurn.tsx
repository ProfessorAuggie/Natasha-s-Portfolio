"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import type { WorkSample } from "@/data";

export const briefSizes =
  "(min-width: 1050px) 27vw, (min-width: 740px) 50vw, 84vw";

// Only the outgoing artwork turns. Keep the new sample and controls live,
// and use a still for the Reel so a turn never mounts a second player.
export function usePaperTurn(featured = false) {
  const [turn, setTurn] = useState<{
    sample: WorkSample;
    backward: boolean;
  } | null>(null);

  const leaf = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = leaf.current;
    if (!node) return;
    // Pausing or changing the device motion preference can interrupt a turn.
    function finish(event: AnimationEvent) {
      if (event.animationName === "turn-sheet") setTurn(null);
    }
    node.addEventListener("animationend", finish);
    node.addEventListener("animationcancel", finish);
    return () => {
      node.removeEventListener("animationend", finish);
      node.removeEventListener("animationcancel", finish);
    };
  }, [turn]);

  function flip(sample: WorkSample, direction: number) {
    if (
      !direction ||
      document.documentElement.classList.contains("paused") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    setTurn({ sample, backward: direction < 0 });
  }

  const sheet = turn && (
    <span
      key={turn.sample.title}
      className="paper-leaf"
      data-backward={turn.backward}
      aria-hidden
      ref={leaf}
    >
      {turn.sample.post ? (
        <q>{turn.sample.post.question}</q>
      ) : (
        turn.sample.image &&
        (featured ? (
          <Image src={turn.sample.image} fill sizes={briefSizes} alt="" />
        ) : (
          <img src={turn.sample.image} alt="" />
        ))
      )}
    </span>
  );
  return { flip, sheet, reset: () => setTurn(null) };
}
