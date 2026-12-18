# Initial source audit — 2026-12-18
Reviewed package.json, README, src/App.jsx (initial portion), src/data.js and src/styles.css on main.
- Vite SPA, React 18, Tailwind 3, Framer Motion 11; npm lockfile; scripts dev/build/preview only.
- App mixes navigation, theme, hero, animation, modal and content state; split into focused components during migration.
- data.js imports profile/doodle, Nykaa visual and deck, Orvana logo and five gallery images. Preserve these assets; Vite ?url imports need migration handling.
- Existing content contains self-reported Ziply and Grafiti metrics, stale fixed tenure, and conceptual Nykaa projections. Verify before publishing; do not convert projections to results.
- Global click effects and cursor, rotating text and hover-only portrait interactions need accessibility review. Existing CSS includes reduced-motion rules.
- README describes an older palette; update after implementation.
- Baseline build and full asset/component audit not run. Next: clone main locally, npm ci && npm run build; inspect remaining components and asset sizes; plan Next migration with existing site preserved until a tested replacement is ready.
