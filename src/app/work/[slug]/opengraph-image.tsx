import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { findProject } from "@/lib/projects";
import { profile } from "@/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Preview({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = findProject(slug) ?? notFound();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#F3EEE3",
        color: "#111111",
        borderLeft: "32px solid #D9541E",
        padding: 68,
      }}
    >
      <span style={{ fontSize: 34 }}>
        {study.brand + "  /  " + study.category}
      </span>
      <span style={{ fontSize: 84, letterSpacing: -4, lineHeight: 1.05 }}>
        {study.title}
      </span>
      <span style={{ fontSize: 32, color: "#94360E" }}>
        {profile.name + "  /  " + profile.role}
      </span>
    </div>,
    size,
  );
}
