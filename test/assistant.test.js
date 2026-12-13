import assert from 'node:assert/strict'
import test from 'node:test'
import worker from '../worker/index.js'
import { publishedTitles } from '../worker/catalogue.js'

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
  assert.match(reply.text, /لانا الطويل/)
  assert.equal(reply.contact.phone, '+963950004933')
})

test('provides safe bilingual guidance on fees, request follow-up and empty listings', async () => {
  for (const [question, lang, topic] of [
    ['رسوم العضوية', 'ar', 'fees'],
    ['track my request', 'en', 'applicationStatus'],
    ['لا توجد فرص', 'ar', 'availability'],
    ['change language', 'en', 'languages'],
  ]) {
    const reply = await (await send(question, {}, { lang })).json()
    assert.equal(reply.topic, topic)
    assert.equal(reply.kind, 'answer')
  }
})

test('hands off unclear questions to Lana with the confirmed phone number', async () => {
  const reply = await (await send('ما فهمت', {}, { lang: 'ar' })).json()
  assert.equal(reply.kind, 'handoff')
  assert.match(reply.text, /لانا الطويل/)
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

test('AI routing returns only curated answers and never model-written text', async () => {
  const env = {
    ASSISTANT_AI_ENABLED: 'true',
    ASSISTANT_LIMIT: { limit: async () => ({ success: true }) },
    AI: { run: async () => ({ response: 'membership' }) },
  }
  const reply = await (await send('كيف فيني انضم للشبكة؟', env, { lang: 'ar' })).json()
  assert.equal(reply.topic, 'membership')
  assert.match(reply.text, /شبكة الأعمال/)
  assert.equal(reply.link.path, '/network')
})

test('public catalogue lookup limits fields and handles empty and unavailable data', async () => {
  const env = { PUBLIC_CATALOGUE_URL: 'https://catalogue.example', PUBLIC_CATALOGUE_KEY: 'public-key' }
  let calledUrl
  const lookup = async (url) => {
    calledUrl = url
    return Response.json([{ title_ar: 'فعالية تجريبية' }])
  }
  const answer = await publishedTitles(env, 'events', true, lookup)
  assert.match(answer, /فعالية تجريبية/)
  assert.equal(calledUrl.pathname, '/rest/v1/events')
  assert.equal(calledUrl.searchParams.get('select'), 'title_ar')
  assert.equal(calledUrl.searchParams.get('status'), 'eq.published')
  assert.equal(calledUrl.searchParams.get('limit'), '3')
  assert.match(await publishedTitles(env, 'news', false, async () => Response.json([])), /no published items/)
  assert.equal(await publishedTitles(env, 'events', true, async () => { throw new Error('unavailable') }), null)
  assert.equal(await publishedTitles(env, 'admin_users', true, lookup), null)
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
