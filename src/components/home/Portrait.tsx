"use client";

import { useState } from "react";
import Image from "next/image";
import { RefreshCw } from "lucide-react";
import { profile, profileImage, doodleImage } from "@/data";

export default function Portrait() {
  const [split, move] = useState(78);
  const photo = split >= 50;
  return (
    <figure>
      <div className="portrait-compare">
        {[doodleImage, profileImage].map((src, index) => (
          <Image
            key={src}
            width={400}
            height={500}
            sizes="(max-width: 400px) 80vw, (max-width: 800px) 320px, (max-width: 1300px) 30vw, 390px"
            alt={index ? profile.name : "Illustration of " + profile.name}
            loading="lazy"
            src={src}
            style={
              index ? { clipPath: "inset(0 " + (100 - split) + "% 0 0)" } : {}
            }
          />
        ))}
        <span aria-hidden style={{ left: split + "%" }}>
          ↔
        </span>
        <input
          type="range"
          aria-label="Compare portrait and doodle"
          aria-valuetext={split + "% portrait, " + (100 - split) + "% doodle"}
          value={split}
          onChange={(e) => move(e.target.valueAsNumber)}
        />
      </div>
      <button onClick={() => move(photo ? 0 : 100)}>
        <RefreshCw size={14} />
        {photo ? "View doodle" : "View portrait"}
      </button>
    </figure>
  );
}
