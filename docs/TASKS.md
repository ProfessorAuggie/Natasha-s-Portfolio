# Tasks

2026-12-24 · Codex · main

- [x] Complete the Next.js migration, consolidate images and verify résumé publishing.
- [x] Simplify portfolio navigation, gallery filtering, marketing insights and contact actions.
- [x] Remove obsolete migration notes and unused code. Preserve source materials and all sample links.
- [x] Pass lint, typecheck, production build and three browser suites locally.
- [ ] Owner review of reported figures and publication rights remains open.

See HANDOFF.md for current verification steps and Git history for earlier work.

- [x] Codex · 2026-12-24 · main — Replace the phone PDF launch prompt with a responsive résumé reader, generate both outputs together and verify mobile scrolling, downloads and accessibility locally.
- [x] Codex · 2026-12-24 · main — Update the headline, About Me and Ziply timeline. Remove the online status and Reddit score. Group results by project and align LinkedIn figures across the site, résumé and deck.
- [x] Codex · 2026-12-24 · main — Unpublish both Orvana sample sale posters and duplicate screenshots from the site and both deck formats. Use a frame from the Reel for its cover.
- [x] Codex · 2026-12-24 · main — Remove the Outreach skills category, its CRM and automation panel and all eight entries. Cover all three remaining controls in the browser test.
- [x] Codex · 2026-12-24 · main — Add email options to the homepage, footer, assistant and case studies. Move the assistant shortcut to Ctrl/Command + V while preserving paste in fields.
- [x] Codex · 2026-12-25 · main — Verify the new résumé against the uploaded LaTeX, align the case studies and check preview and download fidelity.
- [x] Codex · 2026-12-25 · main — Add a persistent theme toggle to the homepage and case studies. Test both palettes and the updated résumé.
- [x] Codex · 2026-12-27 · main — Redesign both themes in charcoal, sand and blue. Add a hand-drawn hero, prominent project and contact links, and responsive controls.
- [x] Codex · 2026-12-27 · main — Apply cream, ink black and burnt orange to both themes. Highlight Get in touch and email while keeping layout and content unchanged.
- [x] Codex · 2026-12-27 · main — Add Hire me to the hero and open email options directly. Preserve View projects and Get in touch.
- [x] Codex · 2026-12-27 · main — Remove the illustrated speaker button and its animations. Keep the assistant in the header, mobile menu and keyboard shortcut.
- [x] Codex · 2026-12-27 · main — Remove the AI tab and its four entries from Skills. Keep Research and Production.
- [x] Codex · 2026-12-27 · main — Add interactive Grafiti and Ziply comparisons and six marketing briefs. Move samples below the hero. Remove the visible footer address and retain Email me.
- [x] Codex · 2026-12-27 · main — Handle a tap immediately after swiping featured work and add a regression test.
- [x] Gemini · 2026-12-27 · main — Update hero headline, move 3-stat Results strip below the hero (keeping Grafiti & Ziply comparison triggers), reorder homepage and nav, split Experience into 4 detailed disclosures + 4 one-line rows, trim Marketing Insights to 3 items, rename My Project→Projects and Achievements→Results. Orvana dates kept as January 2026 – September 2026; Ziply dates unchanged; testimonial skipped.
- [x] Gemini · 2026-12-27 · main — Add subtle UI/UX motion (section Reveal, CountUp numbers ending on exact values, project card lift & cover zoom, button tap feedback, active nav highlight + scroll progress bar, reduced-motion/paused support), Orvana Instagram-style phone view on /work/orvana and Work samples, and Instagram-styled Orvana Project gallery cards (zero invented metrics/posts).
- [x] Codex · 2026-12-27 · main — Promote View resume to a full-size hero button and balance the four actions on phones.
- [x] Codex · 2026-12-27 · main — Prioritize Hire me, View projects, View resume and Get in touch across both themes.
- [x] Codex · 2026-12-27 · main — Animate one Grafiti post in the hero with an original typewriter, replay, reduced motion and a visible server-rendered fallback for section reveals.
- [x] Codex · 2026-12-27 · main — Add three interactive writing samples, filtered Quick look previews, touch and keyboard navigation, illustrated results and a contact envelope. Fix active navigation and taps after swipes.
- [x] Codex · 2026-12-27 · main — Replace the old portfolio PDF and PowerPoint with matching 15-slide editions covering five projects. Update the download label and all chapter links.
- [x] Gemini · 2026-12-27 · main — Add GSAP + ScrollTrigger and Lenis scroll animations in dedicated motion modules: smooth inertia scrolling with anchor support, hero heading/Typewriter parallax & blur-out, scroll-linked word reveals on headings, burnt-orange skills ticker, one-shot count-up stats, pinned horizontal Projects scroll (desktop) / swipe carousel (mobile) with progress bar, fixed directional pixel cat, and Contact fade-up/blur. Services skipped (not present). Preserved all existing uncommitted work.
- [x] Gemini · 2026-12-27 · main — Extend GSAP ScrollTrigger animations through the rest of the homepage (About portrait parallax + bio stagger, Work samples entrance + artwork drift, Experience & Marketing Insights row slide-ins + soft hover highlights, Skills & Tools panel/list stagger, Contact copy/actions/envelope + footer reveals) with `refreshPriority: 1` on the `#projects` pin.
- [x] Codex · 2026-12-27 · main — Share press feedback across buttons and action links while respecting disabled states and motion preferences.
- [x] Codex · 2026-12-27 · main — Check rendered links, anchors and sample files after production builds.
- [x] Codex · 2026-12-27 · main — Run automated link checks in CI independently of the Vercel build.
- [x] Codex · 2026-12-27 · main — Add recruiter mode, inquiry subjects, a bookshelf, saved work, sharing, case navigation, charts, SEO and first-party interaction counts.
- [x] Codex · 2026-12-27 · main — Add drawing, press, cursor, reveal, navigation, theme, portrait and disclosure interactions with keyboard and reduced-motion fallbacks.
- [x] Codex · 2026-12-27 · main — Keep animated stats accessible, prioritize recruiter actions and improve the mobile hero and slider.
- [x] Codex · 2026-12-27 · main — Size the comparison handle to its full width. Keep optional captures in test-results.
- [x] Codex · 2026-12-28 · main — Add directional paper turns to featured briefs and enlarged work samples. Cover keyboard navigation, wraparound, video and reduced motion in the browser tests.
- [x] Codex · 2026-12-28 · main — Replace the old homepage share graphic with a portrait-led card and campaign results. Check the actual image type, dimensions, byte size and metadata in the reader suite.
- [x] Codex · 2026-12-28 · main — Add a distinct share path and JPEG URL. Align fallback text and verify the card metadata without JavaScript.
- [x] Codex · 2026-12-28 · main — Use only the root URL for sharing. Move card and metadata into `portfolio link preview`, version the JPEG and test the homepage without JavaScript and the old links.
- [x] Codex · 2026-12-28 · main — Introduce Natasha in the homepage link preview with a playful line about research and campaign ideas. Keep client results in the portfolio.
- [x] Codex · 2026-12-28 · main — Remove the header sound button and click tones. Preserve Reel audio controls and check mobile and desktop navigation.
- [x] Codex · 2026-12-28 · main — Publish a single lightweight homepage JPEG, remove the old image aliases and verify retired paths, unique metadata and the current image in the reader suite.
- [x] Codex · 2026-12-28 · main — Separate navigation, gallery, résumé and motion modules, simplify route composition, group editable content and consolidate project lookup. Compare all six rendered pages with the original build.
- [x] Codex · 2026-12-28 · main — Add Node and editor conventions, one-command production checks and tests for project, slide and media references. Verify Chromium, Firefox and WebKit locally.
- [x] Codex · 2026-12-28 · main — Align CI with local checks and restore a main-only résumé build for LaTeX edits. Check both formats with an isolated test edit.
- [x] Codex · 2026-12-28 · main — Lead with Ziply AI, Grafiti and Orvana below the hero. Stack full-width cards on phones, group the other cases in More projects, and remove project filters, saving and Quick look.
- [x] Codex · 2026-12-28 · main — Audit all six pages at 360px and 1440px in both themes. Keep the typewriter, cat, return controls and Orvana thumbnails clear of nearby content. Verify dialogs and links, and add browser regression checks.
- [x] Codex · 2026-12-31 · main — Feature Traction Layer AI between Ziply AI and Orvana Collection. Move Grafiti beside Nykaa in More projects and update the browser assertions.
