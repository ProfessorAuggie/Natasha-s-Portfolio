# Engineering decisions

- Work on `main`. Git history records past changes. Use the npm lockfile in
  development, CI and Vercel. Next.js uses Webpack after local Turbopack stalls.
- Compose static pages on the server. Keep interactive state in the relevant
  components. The navigation assistant uses local search and predefined answers.
- Run Next type generation before the standalone TypeScript check. Validate
  production pages with Playwright and axe. See the README for all commands.
- Track images in `assets/images/`. The development and build scripts stage
  only published images in ignored `public/images/` for Vercel resizing.
  Preserve the icon and older work sample URLs through Next.js rewrites.
- GitHub Actions generates the PDF and responsive HTML from the same LaTeX
  source. The website uses the trusted, checked-in Pandoc fragment for the
  résumé dialog. Direct PDF actions use `/natasha-pandey-resume.pdf`. A failed
  compilation leaves both previously published versions available.
- Keep the homepage as the single portfolio sharing URL. Redirect the former
  sharing path to the homepage. The `portfolio link preview` folder owns the
  card and metadata. Version the JPEG filename when its inputs change so
  crawlers that revisit the homepage can fetch fresh artwork. Generate only
  the current static JPEG and reject retired filenames. Keep the project
  previews separate from the homepage card.
