# Natasha Pandey — Marketing Portfolio

Next.js 16 App Router, React 19, strict TypeScript and Tailwind CSS. Use Node 22 or 24.

```sh
npm ci
npm run dev
# Production checks
npm run typecheck
npm run build
npm start
```

The homepage uses src/data.ts and the five work routes use src/caseStudies.ts.
Keep originals in assets and browser downloads in public. Fonts ship with the app.
Vercel should use the repository root, Next.js preset and the commands in vercel.json.
Remove dashboard overrides for Vite or public. The production domain used for SEO
is natasha-portfolio.vercel.app.

Read AGENTS.md and docs before working on main. Commit code and documentation together.

Run npm run lint for formatting and npm test against a running production server.
Install Chromium with npx playwright install chromium or set CHROMIUM_PATH to a
local Chrome executable with H.264 support. TEST_URL defaults to http://localhost:3000.
