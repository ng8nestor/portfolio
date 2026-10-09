# Portfolio conventions

Work only in /Users/ng/dev/portfolio. This project was moved from /Users/ng/dev/portfolio/portfolio_chatgpt. Do not modify other projects. Keep caches and generated artifacts in this project.

## Stack
React, Vite, strict TypeScript, Tailwind CSS v4 via @tailwindcss/vite. Vercel serves dist and the serverless route in api/spotify.ts. This is not Next.js or Create React App. Never install, import, or run react-scripts. Use npm and keep package-lock.json current. Do not use forced peer-dependency installation flags.

## Content
All personal content lives in typed arrays or objects in src/data/. Each data file exports its TypeScript type. Adding a book, city, project, or recommendation must require editing only its data array. Preserve factual content. TODO entries remain explicit until the owner replaces them. Render both live and wip projects; label wip as In progress and give the live project visual primacy. Never invent shipped projects, links, recommendations, or travel stories.

## Implementation
Use TypeScript with strict checking and no explicit any. Keep Spotify credentials on the server; never prefix secrets with VITE_. The client calls /api/spotify. Keep the static fallback usable without configuration. Import bundled map geometry and flag SVGs locally. The world map is a dot matrix rasterized once from country geometry, with great-circle routes and no zoom. Keep project logos in public/logos/ and reference their root URL directly with a stable typographic fallback. Load YouTube iframes only after an explicit play action. Use restrained scroll reveals and interaction animations; always disable motion for prefers-reduced-motion. Respect reduced motion, readable book spines, keyboard interaction, visible focus, and 320px layouts.

## Commands
npm install
npx tsc --noEmit
npm run lint
npm run test:api
npm run build
npm run dev

The build typechecks frontend, server code, and Vite config before generating dist. The Vite development middleware runs the same Spotify handler as Vercel. Use Node 22.13+ (22.23 recommended). Run browser checks at 320px, tablet, and desktop after interface changes. Store screenshots and verification results under verification/.
