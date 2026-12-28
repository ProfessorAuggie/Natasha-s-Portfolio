import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { ImageResponse } from "next/og";
import { profile, profileImage } from "@/data";

export const size = { width: 1200, height: 630 };
export const alt = profile.name + " · " + profile.role + " · Portfolio";
export const contentType = "image/jpeg";

const ink = "#111111";
const cream = "#F3EEE3";
const orange = "#D9541E";

export default async function Preview() {
  const modules = join(process.cwd(), "node_modules");
  const [portrait, heavy, italic, mono] = await Promise.all([
    readFile(join(process.cwd(), "assets", profileImage)),
    readFile(
      join(
        modules,
        "@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff",
      ),
    ),
    readFile(
      join(
        modules,
        "@fontsource/barlow-condensed/files/barlow-condensed-latin-800-italic.woff",
      ),
    ),
    readFile(
      join(
        modules,
        "@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff",
      ),
    ),
  ]);
  const [first, ...last] = profile.name.split(" ");
  const card = new ImageResponse(
    <div
      style={{
        display: "flex",
        ...size,
        background: cream,
        color: ink,
        fontFamily: "Display",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        style={{ position: "absolute", left: 0, top: 0 }}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="1058" cy="500" r="378" fill={orange} />
        <path
          d="M101 64V108 M79 86H123 M85 70L117 102 M85 102L117 70"
          stroke={orange}
          strokeWidth="9"
        />
        <path
          d="M74 468Q215 439 458 446 Q495 447 462 452 Q284 455 153 481 Q308 458 448 456"
          stroke={orange}
          strokeWidth="9"
        />
        <path
          d="M587 383 C627 401 686 350 648 338 C609 326 629 422 741 326 M702 329 Q731 325 742 319 L733 362"
          stroke={ink}
          strokeWidth="7"
        />
      </svg>
      <span
        style={{
          position: "absolute",
          left: 148,
          top: 62,
          fontFamily: "Mono",
          fontSize: 34,
          letterSpacing: 5,
        }}
      >
        PORTFOLIO
      </span>
      <span
        style={{
          position: "absolute",
          left: 72,
          top: 83,
          fontSize: 194,
          letterSpacing: -4,
        }}
      >
        {first}
      </span>
      <span
        style={{
          position: "absolute",
          left: 68,
          top: 237,
          fontFamily: "Slant",
          fontSize: 194,
          letterSpacing: -4,
        }}
      >
        {last.join(" ")}
      </span>
      <span
        style={{
          position: "absolute",
          left: 79,
          top: 505,
          fontSize: 42,
          fontFamily: "Mono",
          letterSpacing: -2,
        }}
      >
        {profile.role}
      </span>
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: 758,
          top: 73,
          width: 374,
          height: 476,
          padding: 15,
          border: "4px solid #111111",
          background: "#FFFCF4",
          transform: "rotate(7deg)",
          boxShadow: "11px 13px 0 #111111",
        }}
      >
        <img
          src={"data:image/jpeg;base64," + portrait.toString("base64")}
          width={336}
          height={420}
          style={{ objectFit: "cover" }}
          alt=""
        />
      </div>
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        style={{ position: "absolute", left: 0, top: 0 }}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M871 55 L1060 38 L1057 45 L1062 51 L1059 58 L1064 68 L1060 75 L1065 84 L877 100 L881 92 L875 84 L879 78 L873 70 L877 65Z"
          fill={orange}
          opacity="0.94"
        />
        <path
          d="M697 89L731 130 M666 143L720 160 M716 193L678 199"
          stroke={orange}
          strokeWidth="10"
        />
        <path
          d="M1093 457 Q1098 518 1150 523 Q1098 528 1093 592 Q1087 528 1036 523 Q1087 518 1093 457Z"
          stroke={ink}
          strokeWidth="5"
          fill={cream}
        />
        <path
          d="M1150 416 Q1152 449 1179 451 Q1152 453 1150 486 Q1147 453 1122 451 Q1147 449 1150 416Z"
          stroke={ink}
          strokeWidth="4"
          fill={cream}
        />
      </svg>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Display", data: heavy },
        { name: "Slant", data: italic },
        { name: "Mono", data: mono },
      ],
    },
  );

  // Compress the rendered card once at build time for messaging apps.
  const jpeg = await sharp(await card.arrayBuffer())
    .jpeg({ quality: 92, chromaSubsampling: "4:4:4" })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": contentType },
  });
}
