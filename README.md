# Natasha-s-Portfolio

High-contrast editorial portfolio for Natasha Pandey, rebuilt in React, Vite, and Tailwind CSS.

## Stack

- React 18
- Vite
- Tailwind CSS
- Lucide icons
- Framer Motion

## Run

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

- `index.html` is the Vite shell that mounts the React app.
- `src/main.jsx` bootstraps the app and loads `src/styles.css`.
- `src/App.jsx` contains the full editorial portfolio experience.
- `src/data.js` centralizes portfolio content.
- `src/components/` holds reusable UI pieces such as cards, headings, and modals.
- `assets/` keeps the legacy images, video, and document assets used by the portfolio.

## Notes

- The design uses a paper/cobalt/ink palette with editorial spacing and motion.
- The build has been validated with `npm run build`.