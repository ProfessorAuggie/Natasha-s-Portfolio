# Natasha Pandey · Content & Brand Marketing

An interactive content marketing portfolio with a static Next.js App Router homepage and five shareable case studies. React, TypeScript, Tailwind CSS, Framer Motion, Lucide, original SVG graphics and self-hosted fonts. No API key, database or external assistant service is required.

## Run locally

Use Node 22.13+ or Node 24 and npm.

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. The brief introduction runs once per tab. Press any key or click to skip. Direct section links and reduced-motion preferences bypass it. Use the reactor, header assistant, mobile menu or Ctrl/Command + V to search commands. The shortcut leaves paste available in fields and dialogs. Arrow keys and Enter select a result. Escape closes the dialog. Sound starts muted. The live clock shows New Delhi time.

The header and case studies have a sun or moon button. Dark mode is the default. The browser saves the visitor’s selection in local storage under `portfolio-theme`. Edit both palettes in `src/styles/globals.css`.

## Project structure

- `assets/images/` holds all image files, including source art, previews and the favicon.
- `assets/documents/` and `assets/videos/` hold original project PDFs and footage.
- `public/` contains downloadable files, approved PDF samples and the browser-ready reel.
- `src/app/` composes the homepage on the server and defines routes, metadata, sitemap and social preview.
- `src/components/home/` separates the interactive shell, hero, reactor, portrait and skills controls from the static career timeline.
- `src/components/projects/` contains the project grid, individual case studies and gallery.
- `src/components/ui/` holds the navigation console and accessible dialog.
- `src/styles/` separates shared rules, navigation, hero, disclosure and project styles.
- `src/types/` defines shared content types. `tests/portfolio.mjs` checks the production site.

Use the `@/` alias for shared modules under `src/`. Portrait, project and gallery previews use Next Image. Keep preview `sizes` aligned with the grid breakpoints when changing columns. Full work samples remain available in the viewer.

## Update the résumé

Edit [resume/resume.tex](resume/resume.tex) and commit to `main`. The **Publish résumé** workflow generates a PDF with pdfLaTeX and a responsive HTML preview with Pandoc. GitHub verifies and commits both files before Vercel publishes them. A failed compilation leaves the previous versions in place. Check the workflow log if the PDF does not update.

The reader uses the generated `resume/preview.html` so phone browsers can display text immediately. Edit the LaTeX source only. PDF links, the command palette and both presentation formats use `/natasha-pandey-resume.pdf`. Keep that address stable. The site copy and slides are separately authored, so update them when a job or figure changes. The repository is public. Include only contact information intended for publication.

For local editing, install Pandoc and TeX Live with `texlive-latex-extra` and `lmodern`. Run `npm run resume`, then review both the homepage reader and `public/natasha-pandey-resume.pdf`. The normal web build needs neither tool.

## Customize

Edit [src/data.ts](src/data.ts) for website content. See [content notes](docs/CONTENT.md) for project scope and evidence.

- The profile object holds identity, links, SEO description, biography, education, headline, availability, contact invitation and production domain.
- Edit experience to update the timeline. Each entry has an introductory body, a list of titled contributions and optional links. Career entries and marketing insights start collapsed.
- The gallery filter menu uses the formats in `workSamples`. The gallery uses workSamples, creativeSamples and redditPosts. Set featured on samples to include them in the initial gallery view. Use `/images/filename.webp` for images stored in `assets/images/`. Before development and production builds, `scripts/prepare-images.mjs` copies only the favicon, portraits and referenced samples to the ignored build directory `public/images/`. Never edit generated copies. Restart the dev server when adding images. Preserve original assets and supply meaningful labels.
- Keep projectOrder and projectCovers in sync with the five case studies. Edit publishedWork in src/data.ts for LinkedIn and Instagram links. Serve reviewed PDF samples from `public/work-samples/`. When adding emails, remove embedded links and tracking targets from public examples and review each page for personal data.
- Keep caseStudies and files keyed to the same slugs. The App Router and sitemap derive their paths from this data. Edit the samples in src/components/projects/Dossier.tsx when adding a different media format.
- Update results, outcomes and answers together. Preserve the reported nature of the results and the conceptual status of the Nykaa project. Replace missing evidence only with authorised links.
- `profile.email` supplies the contact dialog, Gmail and Outlook compose links, the default mail app and copy button.
- `arsenal`, `reports` and `answers` supply tools, analysis and predefined assistant replies. Navigation labels and intro messages are in modules and bootLines.
- Downloadable files live in public. Keep the PDF’s /work/grafiti and /work/orvana#reel links working.
- Edit public/natasha-pandey-portfolio.pptx and export the matching PDF under the same base name. Keep the chapter pages in presentation.chapters aligned with the export. Sync figures across redditPosts, the case studies, résumé and slides when new evidence arrives.
- Theme variables, breakpoints, animations and reduced-motion overrides are in src/styles/globals.css and the relevant feature stylesheet. The reactor is in src/components/home/Reactor.tsx. The favicon is `assets/images/icon.svg`. Next.js generates the social preview from `src/app/opengraph-image.tsx`.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

In another terminal run the production checks with a local Chrome or Chromium installation that supports H.264 playback.

```sh
CHROMIUM_PATH=/usr/bin/chromium npm test
```

Set CHROMIUM_PATH to your browser executable. Alternatively install the Playwright browser with npx playwright install chromium and run npm test if that build supports the reel codec. TEST_URL defaults to http://localhost:3000. Tests check all six pages at 21 widths from 280px to 2560px, expanded career entries, touch navigation in portrait and landscape, axe accessibility rules, metadata, navigation, command search, gallery filters, sample previews, motion, media and downloads. ESLint and Prettier run through npm run lint. Run npm audit for dependency advisories.

For additional layout checks, run these commands while the production server is running.

```sh
npx playwright install --with-deps firefox webkit
npm run test:responsive
```

This checks all six routes in Firefox and WebKit at ten viewport sizes, including both sides of the 680px hero breakpoint.

## Deploy to Vercel

Import the repository root and select Next.js with Node 22 or 24. Use the committed vercel.json settings for npm ci, npm run build and .next. Clear any dashboard overrides pointing at Vite, dist or public. No environment variables are required. For a different domain update profile.site and the links embedded in the résumé.

The production branch is main. Pushes can deploy automatically. Read AGENTS.md and docs before changes. Check GitHub Actions and the Vercel commit status, then verify the homepage, /work/ziply, /opengraph-image, /icon.svg, /robots.txt and /sitemap.xml on the production domain.
