import type { RecentTrack, SpotifyResponse } from '../src/data/music.ts'

export type SpotifyEnvironment = { clientId?: string; clientSecret?: string; refreshToken?: string }
type Dependencies = { environment: () => SpotifyEnvironment; fetcher?: typeof fetch; now?: () => number }
type CacheEntry = { body: SpotifyResponse; until: number }
const fallback: SpotifyResponse = { available: false, tracks: [] }
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null

function extractTracks(payload: unknown): RecentTrack[] {
  if (!isRecord(payload) || !Array.isArray(payload.items)) return []
  const seen = new Set<string>()
  const tracks: RecentTrack[] = []
  for (const item of payload.items) {
    if (!isRecord(item) || !isRecord(item.track)) continue
    const track = item.track
    if (typeof track.id !== 'string' || typeof track.name !== 'string' || !Array.isArray(track.artists) || !isRecord(track.external_urls) || typeof track.external_urls.spotify !== 'string') continue
    if (seen.has(track.id) || !track.external_urls.spotify.startsWith('https://open.spotify.com/track/')) continue
    const artists = track.artists.filter(isRecord).map(artist => artist.name).filter((name): name is string => typeof name === 'string')
    if (!artists.length) continue
    seen.add(track.id)
    tracks.push({ id: track.id, title: track.name, artist: artists.join(', '), url: track.external_urls.spotify })
    if (tracks.length === 3) break
  }
  return tracks
}

export function createSpotifyHandler({ environment, fetcher = fetch, now = Date.now }: Dependencies) {
  let cache: CacheEntry | undefined
  let inFlight: Promise<SpotifyResponse> | undefined
  let token: { value: string; until: number } | undefined
  let retryAfter = 0

  function response(body: SpotifyResponse): Response {
    return Response.json(body, { headers: {
      'Cache-Control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=60',
      'X-Content-Type-Options': 'nosniff',
    } })
  }
  function honorRateLimit(result: Response) {
    if (result.status !== 429) return
    const seconds = Number(result.headers.get('retry-after') ?? 60)
    retryAfter = now() + (Number.isFinite(seconds) ? Math.max(60, seconds) : 60) * 1000
  }
  async function refresh(): Promise<SpotifyResponse> {
    const { clientId, clientSecret, refreshToken } = environment()
    if (!clientId || !clientSecret || !refreshToken || now() < retryAfter) return fallback
    try {
      if (!token || now() >= token.until) {
        const result = await fetcher('https://accounts.spotify.com/api/token', {
          method: 'POST',
          headers: { Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`, 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken }),
          signal: AbortSignal.timeout(7000),
        })
        honorRateLimit(result)
        if (!result.ok) return fallback
        const data: unknown = await result.json()
        if (!isRecord(data) || typeof data.access_token !== 'string') return fallback
        const lifetime = typeof data.expires_in === 'number' ? data.expires_in : 3600
        token = { value: data.access_token, until: now() + Math.max(0, lifetime - 60) * 1000 }
      }
      const result = await fetcher('https://api.spotify.com/v1/me/player/recently-played?limit=10', {
        headers: { Authorization: `Bearer ${token.value}` }, signal: AbortSignal.timeout(7000),
      })
      honorRateLimit(result)
      if (!result.ok) { if (result.status === 401) token = undefined; return fallback }
      const data: unknown = await result.json()
      return { available: true, tracks: extractTracks(data) }
    } catch { return fallback }
  }
  return async function handle(request: Request): Promise<Response> {
    if (request.method !== 'GET') return Response.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'GET' } })
    if (cache && now() < cache.until) return response(cache.body)
    inFlight ??= refresh().then(body => { cache = { body, until: now() + 60_000 }; return body }).finally(() => { inFlight = undefined })
    return response(await inFlight)
  }
}
