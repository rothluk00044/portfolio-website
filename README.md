# Luke Roth — Portfolio

A responsive portfolio built with Next.js, React, and TypeScript.

## Run locally

Install Node.js 20.9 or newer, then run `npm install` and `npm run dev`. Open http://localhost:3000. Run `npm run typecheck` and `npm run build` to validate a production build.

## Deploy

Import this repository into Vercel and use the detected Next.js settings. The production build runs with `npm run build`.

## Content and assets

The page and section content is in `app/page.tsx`, shared links, gallery lists, and experience are in `lib/data.ts`, and reusable navigation and gallery components are in `components`. Design tokens and responsive styles are in `app/style.css`.

Replace the portrait in `public/images/profile`, screenshots in `public/images/forge` and `public/images/risk`, and the PDF in `public/resume`. Update image descriptions in `lib/data.ts` when replacing screenshots. CodeCartography has no supplied screenshots and its repository is private. ForgeOps does not have a confirmed public repository or demo link in the supplied materials.
