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
- Serve the homepage at `/portfolio` with its own canonical and Open Graph URLs.
  Keep the shared card on a named JPEG path. A query parameter on the root
  still advertised the original URL to preview crawlers. Use fragment links
  for same-page navigation so visitors keep their entry URL.
