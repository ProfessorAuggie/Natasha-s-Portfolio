"use client";
import { useState } from "react";
import Image from "next/image";
import { RefreshCw } from "lucide-react";
import { profile, profileImage, doodleImage } from "@/data";

export default function Portrait() {
  const [draw, toggle] = useState(false);
  return (
    <figure>
      <Image
        width={400}
        height={500}
        sizes="(max-width: 400px) 80vw, (max-width: 800px) 320px, (max-width: 1300px) 30vw, 390px"
        alt={draw ? "Illustration of " + profile.name : profile.name}
        loading="lazy"
        src={draw ? doodleImage : profileImage}
      />
      <button onClick={() => toggle(!draw)}>
        <RefreshCw size={14} />
        {draw ? "View portrait" : "View doodle"}
      </button>
    </figure>
  );
}
