# Natasha Pandey · Content & Brand Marketing

An interactive content marketing portfolio with a static Next.js App Router homepage and five shareable case studies. React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis, Framer Motion, Lucide, original SVG graphics and self-hosted fonts. No API key, database or external assistant service is required.

## Run locally

Use Node 22.13+ or Node 24 and npm.

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. The brief introduction runs once per tab. Press any key or click to skip. Direct section links and reduced-motion preferences bypass it. Use the header assistant, mobile menu or Ctrl/Command + V to search commands. The shortcut leaves paste available in fields and dialogs. Arrow keys and Enter select a result. Escape closes the dialog. The live clock shows New Delhi time.

Switch the typewriter between Reddit, Email and LinkedIn by tapping a channel or swiping the illustration. Quick look opens a project summary. Browse the selected category with the arrow buttons, left and right keys, or a horizontal swipe. Escape returns to the project grid. On `/work/orvana` and inside **Work samples** (**Orvana Instagram** button), browse approved Orvana work in an Instagram-style phone view with Posts/Reels tabs, swipeable post viewer and muted-by-default vertical Reel playback.

## Motion and sections

Homepage sections follow the order: **Hero → Results → Projects → About → Work samples → Experience → Marketing Insights → Skills → Contact**, matching the header navigation.

- **Smooth scroll & scroll choreography** live in `src/components/motion/` and `src/styles/scroll-motion.css`: Lenis inertia scrolling with `#anchor` support, hero heading/typewriter parallax and light blur, scroll-linked word reveals on section headings, an accent skills ticker below the hero, rolling result figures (`217.8K`, `433`, `5×`), desktop pinned horizontal **Projects** scrolling with a progress bar (native horizontal touch swipe on mobile), gentle reveals from **About** through the **Footer**, soft hover highlights on **Experience** and **Marketing Insights** rows, and a fixed non-blocking pixel cat that walks with scroll direction and idles when stopped.
- Every effect respects `prefers-reduced-motion` and the header Pause motion toggle. Server HTML stays readable if JavaScript is unavailable.
- **Experience** shows the four recent roles as full expandable disclosures and the four earlier campus/internship roles as compact one-line expandable rows with their full descriptions. **Marketing Insights** displays Market research, Content audit and Marketing insight.

The header and case studies have a sun or moon button. Dark mode is the default. The browser saves the visitor’s selection in local storage under `portfolio-theme`. Edit the cream, ink black and burnt orange palette in `src/styles/globals.css`. Primary buttons use black text on orange. Small accent text adjusts for contrast in each mode.

## Repository map

| Area | Where to work |
| --- | --- |
| Portfolio content | [src/data.ts](src/data.ts) holds the profile, career, results, project briefs and samples. |
| Routes and SEO | `src/app/` composes the homepage, case pages, metadata, sitemap and metrics endpoint. |
| Homepage | `src/components/home/` contains the section layouts, intro, hero and recruiter view. |
| Navigation | `src/components/navigation/` owns the header, active section and command palette. |
| Projects | `src/lib/projects.ts` handles lookup and display order. `src/components/projects/` renders cards, case studies, charts and saved items. |
| Work samples | `src/components/gallery/` handles filters, featured work, page turns and the Instagram viewer. |
| Résumé | Edit [resume/resume.tex](resume/resume.tex). `src/components/resume/` separates server-side reading from the interactive dialog. |
| Motion | `src/components/motion/ScrollEffects.tsx` controls activation and cleanup. Section animations live under `motion/scroll/`. |
| Shared code | `src/components/ui/` holds dialogs, theme and email controls. `src/hooks/` holds shared hooks and `src/types/` holds content types. |
| Styles | `src/styles/` contains global and feature CSS. Project, gallery and page-turn rules live under `src/styles/projects/`. |
| Artwork and downloads | `assets/images/` holds original images. `assets/documents/` and `assets/videos/` hold source documents and footage. `public/` holds deployable downloads and the Reel. |
| Social card | [portfolio link preview](portfolio%20link%20preview/) contains the homepage artwork and metadata. |
| Maintenance | `scripts/` prepares assets and checks links. `tests/` covers functionality and responsive layouts. See [project notes](docs/PROJECT.md). |

Use `@/` for imports across features under `src/`, `@preview/` for the homepage card and relative imports within a feature. Keep filesystem access in server components. Keep image sizes aligned with grid breakpoints.

## Update the résumé

Edit [resume/resume.tex](resume/resume.tex) and commit to `main`. The **Publish résumé** workflow generates a PDF with pdfLaTeX and a responsive HTML preview with Pandoc. GitHub verifies and commits both files before Vercel publishes them. A failed compilation leaves the previous versions in place. Check the workflow log if the PDF does not update.

The reader uses the generated `resume/preview.html` so phone browsers can display text immediately. Edit the LaTeX source only. PDF links, the command palette and both presentation formats use `/natasha-pandey-resume.pdf`. Keep that address stable. The site copy and slides are separately authored, so update them when a job or figure changes. The repository is public. Include only contact information intended for publication.

For local editing, install Pandoc and TeX Live with `texlive-latex-extra` and `lmodern`. Run `npm run resume`, then review both the homepage reader and `public/natasha-pandey-resume.pdf`. The normal web build needs neither tool.

## Customize

Edit [src/data.ts](src/data.ts) for website content. See [content notes](docs/CONTENT.md) for project scope and evidence.

- The profile object holds identity, links, SEO description, biography, education, headline, availability, contact invitation and production domain.
- Edit `experience` to update the timeline. Each entry has an introductory body, a list of titled contributions and optional links. Set `compact: true` to display a role as a compact single-line expandable row under *Earlier roles & leadership*. All career entries and marketing insights start collapsed.
- The gallery filter menu uses the formats in `workSamples`. Set `featured` to an object with `goal` and `decision` on a sample to include it in the brief selector. The first featured item appears initially. Visitors can switch briefs, swipe, preview an asset or open its case study. Use `/images/filename.webp` for images stored in `assets/images/`. Before development and production builds, `scripts/prepare-images.mjs` copies only the favicon, portraits and referenced samples to the ignored build directory `public/images/`. Never edit generated copies. Restart the dev server when adding images. Preserve original assets and supply meaningful labels.
- Keep projectOrder and projectCovers in sync with the five case studies. Edit publishedWork in src/data.ts for LinkedIn and Instagram links. Serve reviewed PDF samples from `public/work-samples/`. When adding emails, remove embedded links and tracking targets from public examples and review each page for personal data.
- Keep caseStudies and files keyed to the same slugs. The App Router and sitemap derive their paths from this data. Update `src/components/projects/ProjectSamples.tsx` when adding a different media format. Case navigation and detail anchors share the steps defined in `Dossier.tsx`.
- The typewriter reads `writingSamples` in src/data.ts. Its four lines fit 21 characters each for Reddit and email, or 11 each for the shorter LinkedIn headline. Keep each result tied to that individual piece. Verify line breaks at phone sizes after editing.
- The hero results strip reads `numberStrip` and the comparisons use `redditPosts` and `emailCampaigns` for both creative examples and metrics. Keep click rates as numeric percentages. The comparison bars show each value relative to the higher of the two.
- The Orvana Instagram phone view and matching gallery cards read `orvanaLogo` and `orvanaInstagram` in `src/data.ts` (keeping `orvana-2.jpeg`–`orvana-5.jpeg` unpublished and omitting any invented followers, likes, comments or posts). `scripts/prepare-images.mjs` stages `orvana-logo.jpeg` alongside the referenced sample artwork.
- Update results, outcomes and answers together. Preserve the reported nature of the results and the conceptual status of the Nykaa project. Replace missing evidence only with authorised links.
- `profile.email` supplies the contact dialog, Gmail and Outlook compose links, the default mail app and copy button. The address stays out of the visible footer. It is still public in email links and the résumé.
- `arsenal`, `reports` and `answers` supply tools, analysis and predefined assistant replies. Navigation labels and intro messages are in modules and bootLines.
- Downloadable files live in public. Keep the PDF’s /work/grafiti and /work/orvana#reel links working.
- Edit `public/natasha-pandey-portfolio.pptx` and export the matching PDF under the same base name. Publish both files together. They do not regenerate automatically from site copy. Update `presentation.slideCount` and `presentation.chapters` in `src/data.ts` when changing the order or number of slides. Verify the clickable index on slide 3, the return links and PDF bookmarks after export. Some PDF exporters drop internal slide links. The Nykaa proposal links to its separate pitch deck.
- Keep figures in the slides, case studies, résumé and individual samples consistent. A single post’s figures differ from the two-post totals.
- Theme variables, breakpoints, animations and reduced-motion overrides are in src/styles/globals.css and the relevant feature stylesheet. The favicon is `assets/images/icon.svg`.

Share [the portfolio](https://natashapandey.vercel.app/) using the homepage URL. See [portfolio link preview](portfolio%20link%20preview/) for the artwork, social metadata and instructions for editing and checking the card. The JPEG filename updates automatically when the preview changes.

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
CHROMIUM_PATH=/usr/bin/chromium node tests/reader.mjs
```

Set CAPTURE=1 for the reader suite to keep desktop and phone screenshots in the ignored test-results directory. The suite exercises recruiter mode, saved projects, copying links, email subjects, chart controls, social previews, the 404 page, theme switching and pause.

Set CHROMIUM_PATH to your browser executable. Alternatively install the Playwright browser with npx playwright install chromium and run npm test if that build supports the reel codec. TEST_URL defaults to http://localhost:3000. Tests check all six pages at 21 widths from 280px to 2560px, expanded career entries, touch navigation in portrait and landscape, axe accessibility rules, metadata, navigation, command search, gallery filters, sample previews, motion, media and downloads. ESLint and Prettier run through npm run lint. Run npm audit for dependency advisories.

For additional layout checks, run these commands while the production server is running.

```sh
npx playwright install --with-deps firefox webkit
npm run test:responsive
```

This checks all six routes in Firefox and WebKit at ten viewport sizes, verifying that the Results strip sits cleanly below the hero and the résumé dialog stays scrollable.

## Deploy to Vercel

Import the repository root and select Next.js with Node 22 or 24. Use the committed vercel.json settings for npm ci, npm run build and .next. Clear any dashboard overrides pointing at Vite, dist or public. No environment variables are required. For a different domain update profile.site and the links embedded in the résumé.

The production branch is main. Pushes can deploy automatically. Read AGENTS.md and docs before changes. Check GitHub Actions and the Vercel commit status, then verify the homepage and its advertised Open Graph image, /work/ziply, /icon.svg, /robots.txt and /sitemap.xml on the production domain.

### Link checks

CI checks every production build for broken internal links, fragments, work samples and
downloads against the generated pages and public files. After building, run
`npm run links` to also check external destinations. Review inaccessible or
login-only links manually. Confirmed 404 and 410 responses fail the check.

## Recruiter and reader features

The 60-second overview, bookshelf, performance comparisons and share images
use the same profile and study data as the main pages. Keep audience endpoints
in sync with the reported LinkedIn growth. The slider reveals two snapshots.
Its intermediate positions have no time or performance meaning. Saved projects
use localStorage on the visitor’s device and fall back to memory if unavailable.

In production, filter Vercel runtime logs for `portfolio-event` to count
homepage and case views, Hire me, other contact clicks and résumé download
requests. These are interactions, not unique visitors, confirmed downloads or
delivered emails. The first-party endpoint accepts fixed event names. The client
sends no cookies, referrer, identifiers, contact details or inquiry text. It
respects Do Not Track and Global Privacy Control. Normal hosting request
metadata and retention settings still apply.
