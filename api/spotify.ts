import { createSpotifyHandler } from '../server/spotify.js'

const handler = createSpotifyHandler({ environment: () => ({
  clientId: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
  refreshToken: process.env.SPOTIFY_REFRESH_TOKEN,
}) })

export default { fetch: handler }
