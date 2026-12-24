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
- GitHub Actions compiles the résumé on source changes. Preview, downloads
  and presentations share `/natasha-pandey-resume.pdf`. Keep the generated
  PDF tracked so a failed compilation leaves the last successful copy online.
