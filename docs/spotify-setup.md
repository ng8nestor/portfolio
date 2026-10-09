# Connect your Spotify once

The site ships with a quiet static fallback. Recently played music requires your own user authorization; client credentials alone cannot access this endpoint.

## 1. Register the app

1. Sign in to the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) with the account whose listening history you want to publish.
2. Create an app. Use a name such as **Nestor Portfolio**, describe it as a personal recently-played display, and select **Web API** if the dashboard asks which API you need. Supply your portfolio URL for its website field. Review Spotify's terms yourself.
3. In the app's settings, register this exact redirect URI: `http://127.0.0.1:8888/callback`. Save the settings. Use the numeric loopback address; `localhost` is not an accepted redirect hostname.
4. Copy the app's Client ID and Client Secret. In development mode the app owner must have an active Spotify Premium subscription. If you authorize a different account, add it to the app's users/access allowlist. Check the current dashboard requirements if Spotify changes eligibility.

## 2. Create the private local environment

From your project folder:

```bash
cd /Users/ng/dev/portfolio
if [ ! -f .env.local ]; then cp .env.example .env.local; fi
```

Edit `.env.local` and add or update the following entries, preserving any existing variables:

```dotenv
SPOTIFY_CLIENT_ID=your_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret
SPOTIFY_REFRESH_TOKEN=
```

Leave `SPOTIFY_REFRESH_TOKEN` empty until you authorize. Keep these values on your computer and in Vercel; do not paste them into chat. This file is ignored by Git. Never add a `VITE_` prefix to these values.

## 3. Authorize the account

```bash
npm run spotify:authorize
```

The included script starts a loopback callback server on port 8888 and prints an authorization link. Open it in your browser and approve the `user-read-recently-played` scope. It validates the random OAuth state, exchanges the one-use code on your computer, and writes the refresh token directly into `.env.local`. It never prints credentials. No extra package is needed.

If you decline, the port is busy, the callback URI differs, or the script times out, fix that issue and rerun it. No callback route needs to be publicly deployed. Do not share the generated authorization URL or `.env.local`.

## 4. Run locally

Restart `npm run dev` after editing environment variables. Open the portfolio and check **Music → Recently played**. Vite's server middleware invokes the same handler as `/api/spotify` in production.

For a direct check, open `http://127.0.0.1:5173/api/spotify`. A connected response contains `available: true` and up to three unique tracks. A successfully connected account with no recent tracks still shows the static fallback. Unconfigured credentials, Spotify outages, and expired permissions produce `available: false` without exposing diagnostic data to visitors.

## 5. Configure Vercel

1. Open the existing [portfolio project environment settings](https://vercel.com/ng-98db/nestor-gonzalez-portfolio/settings/environment-variables). The project is already deployed; no new import is needed.
2. Under **Project Settings → Environment Variables**, add `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, and `SPOTIFY_REFRESH_TOKEN` from `.env.local` for Production (and Preview only if desired). Treat all three as server configuration; mark secrets sensitive where supported.
3. Deploy or redeploy to apply the variables. `/api/spotify` is discovered from `api/spotify.ts` automatically. The project uses the Vercel Web Standard function export, not a Next.js route.
4. Check `/api/spotify` on the deployment. The browser receives only track ID, title, artist, and Spotify link. Your listening history is intentionally public once configured.

The function exchanges the refresh token only when its cached access token expires. Listening data is cached in memory for 60 seconds, concurrent requests share the same fetch, and the Vercel CDN cache also uses `s-maxage=60`. Spotify 429 responses honor `Retry-After`. Failed requests fall back quietly. Each server instance has its own in-memory cache; the CDN provides shared caching. If Spotify revokes or rotates the stored refresh token, rerun the authorization script and update Vercel.

To disconnect, remove the environment variables and redeploy, and revoke the app in your [Spotify account's app settings](https://www.spotify.com/account/apps/). CDN responses may persist briefly for the configured cache interval.

## Official references

- [Spotify Authorization Code flow](https://developer.spotify.com/documentation/web-api/tutorials/code-flow)
- [Spotify refresh tokens](https://developer.spotify.com/documentation/web-api/tutorials/refreshing-tokens)
- [Recently played endpoint and scope](https://developer.spotify.com/documentation/web-api/reference/get-recently-played)
- [Redirect URI requirements](https://developer.spotify.com/documentation/web-api/concepts/redirect_uri)
- [Development mode requirements](https://developer.spotify.com/documentation/web-api/concepts/quota-modes)
- [Vercel Node.js functions and Web Standard exports](https://vercel.com/docs/functions/runtimes/node-js)
