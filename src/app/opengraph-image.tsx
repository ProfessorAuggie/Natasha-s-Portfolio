import { ImageResponse } from "next/og";
import { profile } from "../data";
export const size = { width: 1200, height: 630 };
export const alt = profile.name + " · " + profile.role;
export const contentType = "image/png";
export default function Preview() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "radial-gradient(circle at 81% 50%,#075977,#040c14 42%)",
        display: "flex",
        color: "white",
        alignItems: "center",
        padding: 68,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 720 }}>
        <span style={{ fontSize: 32, color: "#64eaff", letterSpacing: 6 }}>
          {profile.system}
        </span>
        <span
          style={{
            fontSize: 86,
            letterSpacing: -4,
            marginTop: 44,
            lineHeight: 1.04,
          }}
        >
          {profile.headline[1]}
        </span>
        <span style={{ fontSize: 28, marginTop: 54 }}>
          {profile.name} · {profile.role}
        </span>
      </div>
      <svg
        width="360"
        height="360"
        viewBox="0 0 360 360"
        fill="none"
        stroke="#63eaff"
      >
        <circle cx="180" cy="180" r="176" strokeWidth="2" />
        <circle
          cx="180"
          cy="180"
          r="152"
          strokeWidth="14"
          strokeDasharray="30 10"
          stroke="#d74338"
        />
        <circle
          cx="180"
          cy="180"
          r="118"
          strokeWidth="42"
          strokeDasharray="45 17"
        />
        <circle cx="180" cy="180" r="78" strokeWidth="4" />
        <path d="M128 149H232L180 239Z" stroke="white" strokeWidth="12" />
      </svg>
    </div>,
    size,
  );
}
