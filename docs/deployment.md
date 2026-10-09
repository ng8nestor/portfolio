# Production deployment

Live site: https://nestor-gonzalez-portfolio.vercel.app

Vercel project: `ng-98db/nestor-gonzalez-portfolio`.

The local project is linked through the ignored `.vercel/project.json`. Deploy updates from the project root using the installed Vercel CLI:

```bash
npx tsc --noEmit
npm run lint
npm run test:api
npm run build
NO_UPDATE_NOTIFIER=1 XDG_CACHE_HOME="$PWD/.vercel-cache" vercel deploy --prod --yes --scope ng-98db
```

This is a CLI deployment; saving local edits does not automatically publish them. No Git integration was configured.

`.vercelignore` excludes local caches, environment files, and verification artifacts from uploads. Keep credentials in Vercel environment variables; see `spotify-setup.md` to connect Spotify. Its unconfigured endpoint currently returns HTTP 200 with the static fallback.

The server import in `api/spotify.ts` deliberately uses `.js`: TypeScript resolves the source `.ts` locally, while Vercel emits and executes `.js` files.
