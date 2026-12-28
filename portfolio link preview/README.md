# Homepage link preview

Share **https://natashapandey.vercel.app/**. This folder contains the source for the card that appears in chats and social feeds.

- Edit the layout, colours and typography in `card.tsx`. It renders a 1200 × 630 JPEG with local fonts and the original portrait.
- Edit `shareCard` in `src/data.ts` to change the headline and description. The card uses `profile` and `profileImage` from the same file.
- `metadata.ts` sets the homepage canonical URL and the Open Graph and X card fields. Changes to the artwork, portrait, name, role or social copy automatically change the JPEG filename on the next build.
- Next.js serves the image through `src/app/opengraph-image.tsx` and the JPEG rewrite in `next.config.mjs`. Individual project pages have their own images.

Run the production build, start it, then run `node tests/reader.mjs` as described in the repository README. The test checks the homepage HTML with JavaScript disabled and downloads the JPEG directly.

A fresh image filename helps once a service reads the homepage again. WhatsApp controls when it refreshes cached previews. Previously sent messages may keep their original cards.
