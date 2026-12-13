import { handleAssistant } from './assistant.js'
import { json } from './http.js'

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/assistant') return handleAssistant(request, env)
    if (pathname === '/api' || pathname.startsWith('/api/'))
      return json({ error: 'not_found' }, 404)
    return env.ASSETS.fetch(request)
  },
}
