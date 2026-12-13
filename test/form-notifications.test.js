import test from 'node:test'
import assert from 'node:assert/strict'
import { processFormNotifications } from '../worker/form-notifications.js'

const env = { SUPABASE_URL: 'https://example.invalid', SUPABASE_SERVICE_ROLE_KEY: 'server-key', RESEND_API_KEY: 'resend-key' }

test('keeps submissions queued while the domain has a null MX', async (t) => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url) => {
    calls.push(url)
    return Response.json({ Status: 0, Answer: [{ type: 15, data: '0 .' }] })
  })
  await processFormNotifications(env)
  assert.equal(calls.length, 1)
})

test('sends a claimed submission and marks it delivered to the provider', async (t) => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url, options })
    if (url.includes('dns-query')) return Response.json({ Status: 0, Answer: [{ type: 15, data: '10 mx.example.com.' }] })
    if (url.includes('claim_form_notifications')) return Response.json([{ id: 'abc', kind: 'contact', full_name: 'Test', email: 'test@example.org', details: {} }])
    if (url.includes('api.resend.com')) return Response.json({ id: 'mail-id' })
    return new Response(null, { status: 204 })
  })
  await processFormNotifications(env)
  const mail = calls.find((c) => c.url.includes('api.resend.com'))
  assert.equal(mail.options.headers['Idempotency-Key'], 'blf-form/abc')
  assert.deepEqual(JSON.parse(mail.options.body).to, ['info@blf-sy.org'])
  assert.equal(JSON.parse(calls.at(-1).options.body).p_sent, true)
})

test('requeues a failed delivery', async (t) => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url, options })
    if (url.includes('dns-query')) return Response.json({ Status: 0, Answer: [{ type: 15, data: '10 mx.example.com.' }] })
    if (url.includes('claim_form_notifications')) return Response.json([{ id: 'abc', kind: 'contact', full_name: 'Test', email: 'test@example.org', details: {} }])
    if (url.includes('api.resend.com')) return new Response('', { status: 429 })
    return new Response(null, { status: 204 })
  })
  await processFormNotifications(env)
  assert.equal(JSON.parse(calls.at(-1).options.body).p_sent, false)
})
