# Natasha-s-Portfolio

Static portfolio site for Natasha Pandey.

## Structure

- `index.html` - main site entry point
- `assets/css/styles.css` - custom site styling layered on top of Tailwind CDN
- `assets/js/main.js` - page interactivity and modal behavior
- `assets/images/` - profile and project imagery
- `assets/videos/` - video assets for the portfolio gallery
- `assets/docs/` - downloadable presentation files

## Preview

Open `index.html` in a browser, or serve the folder with any static server.

## Local development

Recommended quick start (no install required):

```bash
# Start a local dev server (uses npx to run live-server)
npx live-server --port=3000 --open=./index.html
```

If you prefer npm scripts (requires Node.js):

```bash
npm install
npm start
```

## GitHub Pages

This repository includes a GitHub Pages workflow that publishes the site from the `main` branch.

To enable it:

1. Go to the repository settings on GitHub.
2. Open the Pages section.
3. Set the source to GitHub Actions.
4. Push changes to `main` and the workflow will deploy the site automatically.

## Notes

- This repo is static and intentionally lightweight — no bundler is configured by default. Add a build step if you want JS/CSS bundling or asset optimization.
- Use `npm run optimize-images` as a placeholder to integrate image optimization tooling later.

## Repo improvements added

- `npm run build` now packages `index.html` and `assets/` into the `dist/` folder for deployment.
- `npm run lint` and `npm run format` are available for code quality.
- GitHub Actions: `ci.yml` (lint + build) and updated `pages.yml` deploy workflow that runs the build and publishes `dist/` to GitHub Pages.