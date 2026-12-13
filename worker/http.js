export function json(data, status = 200, headers = {}) {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  })
}

export async function readJson(request, maxBytes) {
  if (Number(request.headers.get('content-length')) > maxBytes) {
    if (request.body) await request.body.cancel().catch(() => {})
    return { error: 'body_too_large' }
  }
  if (!request.body) return { error: 'invalid_json' }

  const reader = request.body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let text = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) return { body: JSON.parse(text + decoder.decode()) }
      bytes += value.byteLength
      if (bytes > maxBytes) {
        await reader.cancel().catch(() => {})
        return { error: 'body_too_large' }
      }
      text += decoder.decode(value, { stream: true })
    }
  } catch {
    await reader.cancel().catch(() => {})
    return { error: 'invalid_json' }
  } finally {
    reader.releaseLock()
  }
}
