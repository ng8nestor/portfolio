import test from 'node:test'
import assert from 'node:assert/strict'
import { createSpotifyHandler } from './spotify.ts'

const request = () => new Request('http://localhost/api/spotify')
const environment = () => ({ clientId: 'test-id', clientSecret: 'test-secret', refreshToken: 'test-refresh' })
const track = (id: string) => ({ track: { id, name: `Track ${id}`, artists: [{ name: 'Artist' }], external_urls: { spotify: `https://open.spotify.com/track/${id}` }, private_field: 'must-not-leak' } })

test('unconfigured returns a cacheable fallback without network calls', async () => {
  const handler = createSpotifyHandler({ environment: () => ({}), fetcher: async () => { throw new Error('Must not fetch') } })
  const result = await handler(request())
  assert.equal(result.status, 200)
  assert.deepEqual(await result.json(), { available: false, tracks: [] })
  assert.match(result.headers.get('cache-control') ?? '', /s-maxage=60/)
})

test('refreshes server-side, limits and deduplicates fields, coalesces requests, caches 60 seconds', async () => {
  let time = 1000
  const calls: { url: string; init?: RequestInit }[] = []
  const fetcher: typeof fetch = async (input, init) => {
    const url = String(input); calls.push({ url, init })
    if (url.includes('/api/token')) return Response.json({ access_token: 'private-access', expires_in: 3600 })
    return Response.json({ items: [track('one'), track('one'), track('two'), track('three'), track('four'), { track: null }] })
  }
  const handler = createSpotifyHandler({ environment, fetcher, now: () => time })
  const results = await Promise.all([handler(request()), handler(request())])
  const body = await results[0].text()
  assert.deepEqual(JSON.parse(body).tracks.map((item: { id: string }) => item.id), ['one', 'two', 'three'])
  assert.doesNotMatch(body, /private|test-secret|test-refresh/)
  assert.equal(calls.length, 2)
  assert.match(String(calls[0].init?.body), /grant_type=refresh_token/)
  assert.equal(new Headers(calls[1].init?.headers).get('authorization'), 'Bearer private-access')
  await handler(request()); assert.equal(calls.length, 2)
  time += 60_001
  await handler(request()); assert.equal(calls.length, 3)
})

test('token failure and malformed responses become the same fallback', async () => {
  for (const response of [new Response('', { status: 401 }), Response.json({}), new Response('bad-json', { status: 200 })]) {
    const handler = createSpotifyHandler({ environment, fetcher: async () => response })
    assert.deepEqual(await (await handler(request())).json(), { available: false, tracks: [] })
  }
})

test('429 respects Retry-After beyond the regular cache window', async () => {
  let time = 1000
  let calls = 0
  const handler = createSpotifyHandler({ environment, now: () => time, fetcher: async input => {
    calls++
    return String(input).includes('/api/token') ? Response.json({ access_token: 'token' }) : new Response('', { status: 429, headers: { 'Retry-After': '180' } })
  } })
  await handler(request()); assert.equal(calls, 2)
  time += 61_000
  await handler(request()); assert.equal(calls, 2)
  time += 181_000
  await handler(request()); assert.equal(calls, 3)
})

test('rejects unsupported methods', async () => {
  const handler = createSpotifyHandler({ environment: () => ({}) })
  const response = await handler(new Request('http://localhost/api/spotify', { method: 'POST' }))
  assert.equal(response.status, 405)
  assert.equal(response.headers.get('allow'), 'GET')
})
