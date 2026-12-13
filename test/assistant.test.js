import assert from 'node:assert/strict'
import test from 'node:test'
import worker from '../worker/index.js'

const url = 'https://blf.example/api/assistant'

function send(message, env = {}, extra = {}) {
  return worker.fetch(
    new Request(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: new URL(url).origin,
      },
      body: JSON.stringify({ message, ...extra }),
    }),
    env,
  )
}

test('returns curated bilingual answers and public contact information', async () => {
  const answer = await send('business incubator')
  assert.equal(answer.headers.get('cache-control'), 'no-store')
  assert.equal((await answer.json()).kind, 'answer')

  const arabic = await send('رقم الهاتف', {}, { lang: 'ar' })
  const reply = await arabic.json()
  assert.match(reply.text, /فريق المنتدى/)
  assert.equal(reply.contact.phone, '+963950004933')
})

test('rejects unsupported methods, cross-origin requests, and the wrong content type', async () => {
  const expected = [
    [new Request(url), 405],
    [
      new Request(url, {
        method: 'POST',
        headers: { Origin: 'https://elsewhere.example' },
      }),
      403,
    ],
    [
      new Request(url, {
        method: 'POST',
        headers: { 'Sec-Fetch-Site': 'cross-site' },
      }),
      403,
    ],
    [new Request(url, { method: 'POST', body: '{}' }), 415],
  ]

  for (const [request, status] of expected) {
    assert.equal((await worker.fetch(request, {})).status, status)
  }
})

test('validates JSON and bounds the streamed request before routing', async () => {
  const post = (body) =>
    worker.fetch(
      new Request(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      }),
      {},
    )

  const malformed = await post('{')
  assert.equal(malformed.status, 400)
  assert.equal((await malformed.json()).error, 'invalid_json')

  const longMessage = await send('a'.repeat(601))
  assert.equal((await longMessage.json()).error, 'invalid_message')

  const oversized = await post(
    JSON.stringify({ message: 'Hello', padding: 'ب'.repeat(4100) }),
  )
  assert.equal(oversized.status, 413)
  assert.equal((await oversized.json()).error, 'body_too_large')
})

test('rate limiting protects model calls', async () => {
  let modelCalls = 0
  const env = {
    ASSISTANT_AI_ENABLED: 'true',
    ASSISTANT_LIMIT: { limit: async () => ({ success: false }) },
    AI: {
      run: () => {
        modelCalls += 1
      },
    },
  }
  const response = await send('business incubator', env)
  assert.equal(response.status, 429)
  assert.equal(response.headers.get('retry-after'), '60')
  assert.equal(modelCalls, 0)
})

test('limits visitor data sent to AI and falls back when output is outside the catalogue', async () => {
  let modelInput
  const env = {
    ASSISTANT_AI_ENABLED: 'true',
    ASSISTANT_LIMIT: { limit: async () => ({ success: true }) },
    AI: {
      run: async (_model, input) => {
        modelInput = JSON.parse(input.messages[1].content)
        return { response: 'Unrecognised model text' }
      },
    },
  }

  const response = await send(
    'business incubator person@example.com +15551234567',
    env,
    {
      previousTopic: 'unrecognised',
    },
  )
  assert.equal((await response.json()).kind, 'answer')
  assert.deepEqual(modelInput, {
    question: 'business incubator [email] [phone]',
    previousTopic: null,
  })
})

test('serves FAQ answers without inference when the limiter binding is missing', async () => {
  let modelCalls = 0
  const response = await send('business incubator', {
    ASSISTANT_AI_ENABLED: 'true',
    AI: {
      run: () => {
        modelCalls += 1
      },
    },
  })
  assert.equal((await response.json()).kind, 'answer')
  assert.equal(modelCalls, 0)
})

test('serves API 404s as JSON and delegates web pages to static assets', async () => {
  const env = {
    ASSETS: { fetch: (request) => new Response(new URL(request.url).pathname) },
  }
  for (const path of ['/api', '/api/unknown']) {
    const response = await worker.fetch(
      new Request('https://blf.example' + path),
      env,
    )
    assert.equal(response.status, 404)
    assert.equal((await response.json()).error, 'not_found')
  }
  const page = await worker.fetch(
    new Request('https://blf.example/programs'),
    env,
  )
  assert.equal(await page.text(), '/programs')
})
