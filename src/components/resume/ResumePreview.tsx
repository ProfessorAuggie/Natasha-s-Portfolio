import { readFileSync } from "node:fs";
import path from "node:path";

// Keep filesystem access in a server component. Only render our trusted Pandoc output.
export default function ResumePreview() {
  const preview = readFileSync(
    path.join(process.cwd(), "resume/preview.html"),
    "utf8",
  );
  return (
    <article
      className="resume-sheet"
      aria-label="Résumé preview"
      dangerouslySetInnerHTML={{ __html: preview }}
    />
  );
}
