# Production deployment

Live site: https://nestor-gonzalez-portfolio.vercel.app

Vercel project: `ng-98db/nestor-gonzalez-portfolio`.

The Vercel project is connected to the GitHub repository [ng8nestor/portfolio](https://github.com/ng8nestor/portfolio), with `main` as the production branch.

- **Production:** every push or merge to `main` deploys the live site. Merge through a pull request; do not deploy feature branches to production by hand, or the live site and `main` drift apart.
- **Previews:** every other pushed branch gets its own preview deployment, and Vercel links it on the pull request.

Before merging, run the same checks the build depends on:

```bash
npx tsc --noEmit
npm run lint
npm run test:api
npm run build
```

### Manual deploy (fallback only)

The local project is linked through the ignored `.vercel/project.json`. If GitHub or the integration is unavailable, deploy from an up-to-date `main` checkout with the installed Vercel CLI:

```bash
NO_UPDATE_NOTIFIER=1 XDG_CACHE_HOME="$PWD/.vercel-cache" vercel deploy --prod --yes --scope ng-98db
```

Then make sure the commit you deployed is on `main`.

`.vercelignore` excludes local caches, environment files, and verification artifacts from uploads. Keep credentials in Vercel environment variables; see `spotify-setup.md` to connect Spotify. Its unconfigured endpoint currently returns HTTP 200 with the static fallback.

The server import in `api/spotify.ts` deliberately uses `.js`: TypeScript resolves the source `.ts` locally, while Vercel emits and executes `.js` files.
