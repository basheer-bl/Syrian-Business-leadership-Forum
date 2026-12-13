import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { Readable } from 'node:stream'
import worker from './worker/index.js'
import { assetHeaders } from './build/assetHeaders.js'

// Keep the regular Vite preview usable without Cloudflare credentials.
// Wrangler serves the same endpoint with the Workers AI binding.
function localAssistant() {
  return {
    name: 'local-assistant',
    configureServer(server) {
      server.middlewares.use('/api/assistant', async (req, res, next) => {
        if (req.url !== '/' && !req.url?.startsWith('/?')) return next()
        try {
          const method = req.method || 'GET'
          const request = new Request(
            `http://${req.headers.host}/api/assistant`,
            {
              method,
              headers: new Headers(req.headers),
              ...(!['GET', 'HEAD'].includes(method) && {
                body: Readable.toWeb(req),
                duplex: 'half',
              }),
            },
          )
          const response = await worker.fetch(request, {})
          res.writeHead(response.status, Object.fromEntries(response.headers))
          res.end(await response.text())
        } catch {
          res.writeHead(500, { 'Content-Type': 'application/json' })
          res.end('{"error":"unavailable"}')
        }
      })
    },
  }
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    build: { assetsDir: 'build' },
    plugins: [
      react(),
      localAssistant(),
      command === 'build' && assetHeaders(env.VITE_SUPABASE_URL?.trim()),
    ],
  }
})
