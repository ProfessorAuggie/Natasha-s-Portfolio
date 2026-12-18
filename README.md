# Natasha Pandey — Marketing Portfolio

Next.js App Router portfolio with React, TypeScript entry points, Tailwind CSS and Framer Motion. Existing JSX components are being migrated incrementally.

## Development

```sh
npm install
npm run dev
npm run typecheck
npm run build
```

Regenerate the stale npm lockfile with npm install before using npm ci. Build and deployment verification are deferred by the owner.

## Structure

- src/app: homepage, layout and dedicated work routes
- src/components: reusable portfolio components
- src/data.js and src/caseStudies.js: portfolio content
- assets: existing creative assets
- docs: shared project context, decisions, tasks and handoff

All AI developers work sequentially on main. Read AGENTS.md and docs/HANDOFF.md before changes. Update shared docs with each checkpoint.
