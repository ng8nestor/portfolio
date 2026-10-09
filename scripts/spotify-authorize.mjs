// Run locally once. This file is never imported by the browser or deployed API.
import { createServer } from 'node:http'
import { randomBytes, timingSafeEqual } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'

try { process.loadEnvFile('.env.local') } catch { /* Environment variables also work. */ }
const clientId = process.env.SPOTIFY_CLIENT_ID
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET
if (!clientId || !clientSecret) {
  console.error('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local first. See docs/spotify-setup.md.')
  process.exit(1)
}
const redirectUri = 'http://127.0.0.1:8888/callback'
const state = randomBytes(32).toString('hex')
const authorization = new URL('https://accounts.spotify.com/authorize')
authorization.search = new URLSearchParams({ client_id: clientId, response_type: 'code', redirect_uri: redirectUri, scope: 'user-read-recently-played', state }).toString()
let processing = false
const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', 'http://127.0.0.1:8888')
  response.setHeader('Content-Type', 'text/plain; charset=utf-8')
  response.setHeader('Cache-Control', 'no-store')
  response.setHeader('Referrer-Policy', 'no-referrer')
  if (request.method !== 'GET' || url.pathname !== '/callback') { response.writeHead(404).end('Not found.'); return }
  const actualState = Buffer.from(url.searchParams.get('state') ?? '')
  const expectedState = Buffer.from(state)
  if (actualState.length !== expectedState.length || !timingSafeEqual(actualState, expectedState)) { response.writeHead(403).end('State mismatch. Start again from the link in your terminal.'); return }
  if (url.searchParams.has('error')) { response.writeHead(400).end('Authorization was declined. You can rerun the script.'); server.close(); return }
  const code = url.searchParams.get('code')
  if (!code || processing) { response.writeHead(400).end('Missing or already-processing authorization code.'); return }
  processing = true
  try {
    const result = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST', headers: { Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: redirectUri }), signal: AbortSignal.timeout(10_000),
    })
    if (!result.ok) throw new Error(`Spotify token exchange returned HTTP ${result.status}.`)
    const data = await result.json()
    if (typeof data.refresh_token !== 'string') throw new Error('Spotify did not return a refresh token.')
    if (typeof data.scope !== 'string' || !data.scope.split(' ').includes('user-read-recently-played')) throw new Error('The required listening-history scope was not granted.')
    let env = ''
    try { env = await readFile('.env.local', 'utf8') } catch { /* Create within the project. */ }
    for (const [key, value] of Object.entries({ SPOTIFY_CLIENT_ID: clientId, SPOTIFY_CLIENT_SECRET: clientSecret, SPOTIFY_REFRESH_TOKEN: data.refresh_token })) {
      const line = `${key}=${JSON.stringify(value)}`
      const pattern = new RegExp(`^${key}=.*$`, 'm')
      env = pattern.test(env) ? env.replace(pattern, () => line) : `${env.trimEnd()}\n${line}\n`
    }
    await writeFile('.env.local', env, { mode: 0o600 })
    response.end('Connected. The refresh token was saved to .env.local. You can close this tab.')
    console.log('Connected. Refresh token saved in .env.local; no secrets printed. Add the three values to Vercel environment variables, then redeploy.')
  } catch (error) {
    response.writeHead(502).end('Could not finish the token exchange. Check the terminal, then run the script again.')
    console.error(error instanceof Error ? error.message : 'Token exchange failed.')
    process.exitCode = 1
  } finally { server.close() }
})
server.on('error', error => { console.error(`Local callback could not start: ${error.message}`); process.exitCode = 1 })
server.listen(8888, '127.0.0.1', () => console.log(`Open this URL, then authorize your Spotify account:\n\n${authorization.href}\n\nWaiting at ${redirectUri}. Press Ctrl+C to stop.`))
const timeout = setTimeout(() => { console.error('Authorization timed out. Run the script again.'); server.close(); process.exitCode = 1 }, 600_000)
timeout.unref()
server.on('close', () => clearTimeout(timeout))
