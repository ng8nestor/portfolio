# Nestor Gonzalez — Code & curiosity

Built with Claude Code as an experiment in AI-assisted development. For my own engineering work, see [nest finance](https://github.com/ng8nestor/nest-finance) and [reprise](https://github.com/ng8nestor/reprise).

A personal portfolio with React, Vite, strict TypeScript, and Tailwind CSS v4. Typography leads; interactions reveal the details.

## Run

Use Node 22.13+ (built with 22.23.2).

```bash
npm install
npx tsc --noEmit
npm run test:api
npm run lint
npm run build
npm run dev
```

Open http://127.0.0.1:5173. The development server also serves `/api/spotify` using the production handler. It returns the static fallback until configured. The static Vite preview command does not emulate serverless functions.

## Content

Edit arrays and objects under `src/data/`. Every file exports its type, and adding entries requires no component edits.

| File | Content |
| --- | --- |
| `profile.ts` | Identity, contact links, about prose and writing prompt |
| `projects.ts` | Projects, status, technical decisions, stack, links, logo path |
| `videos.ts` | YouTube or Drive IDs, titles, publication status, Drive availability, featured order |
| `books.ts` | Finished/current reading, spine colors and height, notes |
| `travel.ts` | Cities, longitude/latitude, visit years, stories, favorite spots, photos |
| `movies.ts` | Ranked movies, poster paths, and personal ratings |
| `music.ts` | Ranked albums and artists, cover paths, Spotify profile and fallback |
| `shows.ts` | TV recommendations |
| `podcasts.ts` | Show, host, quote and who said it, optional link |
| `football.ts` | FC Barcelona and Selección Mexicana de Fútbol, attended matches, scores, stadiums, locations, photos |
| `lineup.ts` | Personal XI, coach, shirt numbers, captain, pitch positions, optional player notes |
| `essays.ts` | Published essays; empty shows “Coming soon” |
| `navigation.ts` | Desktop section navigator labels and anchor order |

For recommendation placeholders, replace their TODO fields and set `status: 'ready'`. Bucket-list completion is owned by this data file, not editable by visitors. Both project statuses render: nest finance is live and has visual primacy; reprise is in progress with no invented links.

The finance card uses `public/logos/brand copy/nest-logo.png` through its direct public URL. Replace that file to update the artwork, or select another variant in `src/data/projects.ts`. A typographic fallback preserves the layout if the image is unavailable. The reprise card uses `public/logos/reprise_logo copy.png`, with its background color set in `src/data/projects.ts`. Replace that file to update the logo without changing the component. Other artwork lives in `public/media/`; its paths are in the respective data arrays. Travel photos can use local paths under `public/`.

Videos support both published YouTube films and Drive previews through `src/data/videos.ts`. The 2026 preview points to `2026_untilOct.mp4`; the video stays in Drive rather than being bundled with the site. Before setting a Drive entry's `availability` to `'public'`, set the file's General access to **Anyone with the link / Viewer** and verify it in a signed-out window. A `'private'` entry shows a coming-soon card without a broken player or public file link. Only share the intended video, not its parent folder.

To publish the finished film later, change that entry's `source` to `'youtube'`, replace `id` with its YouTube video ID, change `status` to `'published'`, remove `availability`, and update its title/label. No component edits or API key are needed. Players load only after Play; closing a player unloads it and returns keyboard focus to the play button.

## Design

Cool paper `#F6F7F9`, true black `#000000`, Mexico flag green `#006847`, muted slate `#626873`, rule `#CED2D9`, and pale green `#E5F0EB`. Locally hosted Inter Tight handles the interface; Georgia italic supplies the editorial counterpoint. The large, offset “Code & curiosity” is the primary gesture. A single-page, ruled layout keeps projects first and the personal collection easy to navigate. Book spine colors are content-specific exceptions to the six-color interface palette.

Sections reveal as they enter the viewport; movie posters and album covers use a short stagger per row. Project technical decisions expand and collapse smoothly using accessible buttons. Travel flags crossfade while the selected city text settles into place. Book and artwork interactions have restrained motion. Reduced-motion preferences disable animations. Book spines lift and turn before the notes unfold from their binding. Book dialogs use the native modal for focus containment, Escape, and focus return. Common English-edition cover palettes inform the locally rendered spines; editions can differ.

The bundled world geometry is projected and rasterized once onto an offscreen canvas. A staggered sample becomes three SVG dot paths. Visited countries are a light green; the active country and its cities use the site's green. Great-circle routes start at NJ/NY and wrap the projection correctly. Overlapping targets fan apart with leader lines, with no zoom. The map and the flag panel share one card above a city index grouped by country. Hovering or focusing a city shows its label, route, and flag; hovering a country highlights all its cities and shows its flag. Clicking keeps a place open and reveals its travel story. Arrow keys, Home, End, Enter, and Escape work on the map and city list.

## Vercel

Vercel deploys `main` to production through its GitHub integration, and other branches get preview deployments; see [deployment](docs/deployment.md). `vercel.json` sets the build/output and serverless function duration. See [Spotify setup](docs/spotify-setup.md) for the one-time OAuth process and production environment variables. All other features work without configuration.

## Dependencies

Only the React/TypeScript Vite scaffold and requested D3 Geo, TopoJSON, world-atlas, flag-icons, Tailwind v4, and type packages are installed. ESLint and its plugins come from the Vite scaffold. Inter Tight is vendored with its SIL Open Font License in `public/fonts/`.

## Personal XI

The 4-3-3 lineup is in `src/data/lineup.ts`. Edit the player array to change a shirt number, player, captain, pitch coordinates, or add a personal note. Positions intentionally reflect Nestor’s picks. Neuer defaults to number 1. The pitch and squad list select the same player; arrow keys navigate spatially across the pitch and sequentially through the squad list. Home and End select the first and last list entries. The lineup enters on scroll, can be replayed on demand, and respects reduced motion. No player photography or additional packages are required.

The Football section follows the Personal index and groups both teams with the XI. See [adding football matches](docs/football-content.md) for scores, venues, and photo instructions. Four attended matches are seeded with verified results and optional photo arrays. Scoring details expand with a keyboard-accessible toggle. The starred World Cup opener currently uses the June 11, 2026 match in Mexico City; the year was inferred from context. See `docs/football-sources.md` for source links.

Match records use a ticket treatment with perforated stubs, a pointer-responsive tilt, and a gold accent on the favorite. View memories opens a native photo-and-notes dialog; edit `photos` and `note` in `src/data/football.ts` to fill it. Both ticket and book motion stop under reduced-motion preferences.

The labeled section rail appears at 701px and wider, in a reserved right gutter. The current section name stays visible. Hovering anywhere over the rail or focusing a link with the keyboard reveals all section names. The green label and mark follow the reading position. Links are native anchors. Tracking pauses below the rail breakpoint and responds to late-loading content or expanded cards.
