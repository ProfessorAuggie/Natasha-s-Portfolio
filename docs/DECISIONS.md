# Decisions
2026-12-18: Owner authorized stack changes and delegated technical choices. Selected Next.js App Router, React, TypeScript, Tailwind, Motion, Lucide, pnpm, ESLint/Prettier, Playwright, GitHub Actions, Vercel. MDX and Zod when justified; GSAP only for advanced motion if needed. Stable compatible versions after audit. Current app remains Vite/React until migration. No backend/database by default.
GitHub is shared source of truth; main is the sole active development branch per owner instruction. No new branches. Main pushes may trigger Vercel production deployments; coordinate with owner. Git history replaces manual changelog. Target WCAG 2.2 AA and Lighthouse performance 90+; not yet measured.

Owner directed implementation to proceed without blocking on build/deployment verification. Record checks as deferred, not passed. Main only.

2026-12-20 — Keep npm for lockfile parity with CI and Vercel. Next 16, React 19,
strict TS, Fontsource and native dialogs/disclosures replace the transitional
Next 15 and Motion setup. Run next typegen before standalone tsc so clean
checkouts have Next image declarations. Use Webpack after Turbopack stalled locally.

2026-12-20 — Serve one corrected PDF for both preview and download so the
timeline and résumé stay consistent. The source Drive PDF still uses open-ended
dates. Do not replace the web copy with that version.

2026-12-20 — Public résumé is now a one-page, single-column rewrite using
portfolio and prior PDF facts. Source PDF remains in Git history at 67ed625.
Keep its contact fields public-safe and verify PDF text, links and page count
when updating. Present marketing counts as reported and Nykaa as a proposal.

2026-12-21 — The navigation assistant is deterministic, with predefined answers
and local filtering. Use the native dialog for focus handling and web audio
only after an explicit opt-in. Framer Motion handles transitions and logged
growth bars. ESLint, Prettier, TypeScript and axe-core checks run in CI.

2026-12-23 — Group components by home, projects and ui. Keep the App Router
in src/app and content in src/data.ts. Move shared and feature CSS to
src/styles. The reactor uses IntersectionObserver to pause offscreen. The
mobile menu and keyboard command palette use the same dialog.

2026-12-23 · Codex · main — Compose the homepage in the server route.
Keep the console and résumé state in InteractiveShell, with separate portrait,
skills and project controls. Keep content in src/data.ts and resolve shared
imports through @/. Use Next Image for thumbnails and the portrait. Preserve
the full source URLs for sample dialogs and downloads.

2026-12-23 · Codex · main — Track standalone images only in assets/images.
Generate the published subset as static responses from the portfolio data.
Keep source documents and video under assets, with reviewed downloads under
public. Preserve /icon.svg and /work-samples/*.webp through rewrites.

2026-12-23 · Codex · main — On Vercel the static image route returned full
images for thumbnail requests. Replace that route with predev and prebuild
steps that copy only the published subset to ignored public/images. Edit
only assets/images. This keeps one tracked folder and enables Vercel resizing.

2026-12-24 · Codex · main — Keep one editable résumé at resume/resume.tex.
Compile in GitHub Actions when the source changes. Check the PDF before
publishing to the stable path shared by the site, PDF and PowerPoint.
TeX stays out of the browser and Vercel runtime.
