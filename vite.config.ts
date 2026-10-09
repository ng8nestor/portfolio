import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import spotify from './api/spotify.ts'

export default defineConfig(({ mode }) => {
  const environment = loadEnv(mode, process.cwd(), 'SPOTIFY_')
  for (const [key, value] of Object.entries(environment)) process.env[key] ??= value
  return {
    plugins: [react(), tailwindcss(), {
      name: 'local-spotify-api',
      configureServer(server) {
        server.middlewares.use('/api/spotify', async (request, response) => {
          try {
            const result = await spotify.fetch(new Request('http://localhost/api/spotify', { method: request.method ?? 'GET' }))
            response.statusCode = result.status
            result.headers.forEach((value, key) => response.setHeader(key, value))
            response.end(await result.text())
          } catch {
            response.setHeader('Content-Type', 'application/json')
            response.end(JSON.stringify({ available: false, tracks: [] }))
          }
        })
      },
    }],
    server: { host: '127.0.0.1', port: 5173, strictPort: true },
  }
})
