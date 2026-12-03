# Nestor Gonzalez — portfolio

My personal site: the software I've built, plus the films, books, writing and travel I care about outside of code.

**Live → [nestor-gonzalez-portfolio.vercel.app](https://nestor-gonzalez-portfolio.vercel.app)**

Built with Claude Code as an experiment in AI-assisted development. For my main engineering projects, see [nest finance](https://github.com/ng8nestor/nest-finance) and [reprise](https://github.com/ng8nestor/reprise).

## What's on the site

| Section       | What it shows                                                                                   |
| ------------- | ----------------------------------------------------------------------------------------------- |
| Selected work | Projects with their status, stack, key technical decisions, and links to the live app and code. |
| Films         | Videos I've made, loaded only when you press Play.                                              |
| About         | Who I am and what I want to work on next.                                                       |
| Books         | Books I've read and am reading, as a shelf of spines that open into notes.                      |
| Essays        | Published writing.                                                                              |
| Travel        | An interactive world map of places I've been, with routes and short stories.                   |
| Football      | My teams, matches I've attended, and a personal starting XI.                                    |
| Let's talk    | Contact links.                                                                                  |

## Engineering

- **Strict TypeScript, content as data.** Every section reads from a typed array in `src/data/`, so adding a book, city or project means editing one data file, not a component.
- **Secrets stay on the server.** The "now playing" music card calls a Vercel serverless function (`api/spotify.ts`) that holds the Spotify credentials. The browser never sees them, and the card falls back to static content when the API isn't configured. The handler has its own tests (`npm run test:api`).
- **A map drawn once, not on every frame.** World geometry is projected and rasterized a single time onto an offscreen canvas and turned into SVG dot paths, with great-circle routes that wrap the projection correctly.
- **Accessible by default.** Keyboard navigation on the map, city list and football lineup; native `<dialog>` elements for focus handling and Escape; visible focus; layouts that work at 320px wide; and every animation switched off under `prefers-reduced-motion`.
- **Light on dependencies.** React, D3 Geo, TopoJSON, world-atlas and flag-icons at runtime; fonts are self-hosted.

## Tech stack

|                      |                                                                    |
| -------------------- | ------------------------------------------------------------------ |
| React + Vite         | Single-page site with fast builds and hot reload.                  |
| TypeScript (strict)  | Types for every data file and component; the build fails on errors. |
| Tailwind CSS v4      | Styling through the official Vite plugin.                          |
| D3 Geo + TopoJSON    | Map projection and country geometry for the travel map.            |
| Vercel               | Static hosting, the Spotify serverless function, preview deploys.  |

## Run it locally

Use Node 22.13 or newer.

```bash
git clone https://github.com/ng8nestor/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://127.0.0.1:5173. The dev server also serves `/api/spotify` with the production handler; it returns the static fallback until you configure it ([Spotify setup](docs/spotify-setup.md)).

Checks run before every merge:

```bash
npx tsc --noEmit
npm run lint
npm run test:api
npm run build
```

## Editing content

Everything personal lives in `src/data/`. Each file exports its type, and adding an entry needs no component changes.

| File            | Content                                                         |
| --------------- | --------------------------------------------------------------- |
| `profile.ts`    | Identity, contact links, about text                             |
| `projects.ts`   | Projects, status, technical decisions, stack, links, logo path  |
| `videos.ts`     | YouTube or Drive videos, titles, publication status             |
| `books.ts`      | Finished and current reading, spine colors, notes               |
| `travel.ts`     | Cities, coordinates, visit years, stories, photos               |
| `movies.ts`     | Ranked movies and ratings                                       |
| `music.ts`      | Ranked albums and artists, Spotify profile and fallback         |
| `shows.ts`      | TV recommendations                                              |
| `podcasts.ts`   | Shows, hosts and favorite quotes                                |
| `football.ts`   | Teams, attended matches, scores, stadiums, photos               |
| `lineup.ts`     | Personal starting XI                                            |
| `essays.ts`     | Published essays; an empty list shows "Coming soon"             |
| `navigation.ts` | Section navigator labels and order                              |

More detail: [deployment](docs/deployment.md), [Spotify setup](docs/spotify-setup.md), [adding football matches](docs/football-content.md), [artwork sources](docs/artwork-sources.md).

## Deployment

Vercel deploys `main` to production through its GitHub integration, and every other branch gets a preview deployment. See [docs/deployment.md](docs/deployment.md).

## About

I'm **Nestor Gonzalez**, a Computer Science student at Montclair State University (B.S. expected January 2027), looking for a full-time software engineering role.

[Portfolio](https://nestor-gonzalez-portfolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/nestorgonzalez8) · [GitHub](https://github.com/ng8nestor) · ng8.nestor@gmail.com
