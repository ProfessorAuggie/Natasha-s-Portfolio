import { dossiers } from "@/data";

const events = new Set<string>([
  "home",
  "hire",
  "contact",
  "resume-download",
  ...dossiers.map(({ slug }) => slug),
]);

export function POST(request: Request) {
  const event = request.headers.get("x-portfolio-event");
  if (
    request.headers.get("sec-fetch-site") !== "same-origin" ||
    !event ||
    !events.has(event)
  )
    return new Response(null, { status: 400 });

  // Count only fixed event names in the hosting provider's runtime logs.
  console.info("portfolio-event", event);
  return new Response(null, { status: 204 });
}
