import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { contact } from './contact.mjs'
import { parseLeetCode } from './activity.mjs'

const message = {
  name: 'Test User',
  email: 'test@example.com',
  subject: 'Website',
  message: 'Testing email delivery.',
}

test('The contact handler validates, sends via Resend and limits requests', async (t) => {
  const sent = []
  const server = contact({
    apiKey: 're_test_key',
    to: 'owner@example.com',
    fetchImpl: async (url, init) => {
      sent.push({ url, init })
      return new Response(JSON.stringify({ id: 'email-1' }), { status: 200 })
    },
  }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const url = 'http://127.0.0.1:' + server.address().port
  const submit = (body) =>
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  for (const invalid of [
    { name: '  ' },
    { message: ' ' },
    { subject: '' },
    { email: 'missing@domain' },
    { message: '!'.repeat(5001) },
  ])
    assert.equal((await submit({ ...message, ...invalid })).status, 400)
  assert.equal(sent.length, 0)
  const response = await submit({ ...message, extra: 'discarded' })
  assert.equal(response.status, 201)
  assert.deepEqual(await response.json(), { saved: true })
  assert.equal(sent.length, 1)
  assert.equal(sent[0].url, 'https://api.resend.com/emails')
  assert.equal(sent[0].init.method, 'POST')
  assert.equal(sent[0].init.headers.Authorization, 'Bearer re_test_key')
  assert.deepEqual(JSON.parse(sent[0].init.body), {
    from: 'Portfolio Contact <onboarding@resend.dev>',
    to: ['owner@example.com'],
    reply_to: message.email,
    subject: '[Portfolio] ' + message.subject,
    text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
  })
  for (let i = 0; i < 4; i++) assert.equal((await submit(message)).status, 201)
  assert.equal((await submit(message)).status, 429)
  assert.equal(sent.length, 5)
})

test('No success is returned when Resend is unconfigured or rejects delivery', async (t) => {
  const unconfigured = contact({ apiKey: '', to: '' }).listen(0, '127.0.0.1')
  await once(unconfigured, 'listening')
  t.after(() => unconfigured.close())
  const r1 = await fetch('http://127.0.0.1:' + unconfigured.address().port, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  })
  assert.equal(r1.status, 500)
  assert.ok((await r1.json()).error)

  const failing = contact({
    apiKey: 're_test_key',
    to: 'owner@example.com',
    fetchImpl: async () => new Response('error', { status: 403 }),
  }).listen(0, '127.0.0.1')
  await once(failing, 'listening')
  t.after(() => failing.close())
  const r2 = await fetch('http://127.0.0.1:' + failing.address().port, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  })
  assert.equal(r2.status, 500)
  assert.ok((await r2.json()).error)
})

test('The contact handler accepts a pre-parsed request body for serverless hosts', async (t) => {
  let called = false
  const app = contact({
    apiKey: 're_test_key',
    to: 'owner@example.com',
    fetchImpl: async () => {
      called = true
      return new Response(JSON.stringify({ id: 'email-2' }), { status: 200 })
    },
  })
  const server = (req, res) => {
    req.body = { ...message }
    return app(req, res)
  }
  const httpServer = (await import('node:http')).createServer(server).listen(0, '127.0.0.1')
  await once(httpServer, 'listening')
  t.after(() => httpServer.close())
  const res = await fetch('http://127.0.0.1:' + httpServer.address().port, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  })
  assert.equal(res.status, 201)
  assert.deepEqual(await res.json(), { saved: true })
  assert.equal(called, true)
})

test('LeetCode counts solved problems separately from daily attempts', () => {
  const end = Date.UTC(2026, 2, 2)
  const query = (name, data) => ({
    queryKey: [name, { username: 'test' }],
    state: { dataUpdatedAt: end + 1234, data },
  })
  const queries = [
    query('userProfileCalendar', {
      matchedUser: {
        userCalendar: {
          submissionCalendar: JSON.stringify({
            [end / 1000 - 86400]: 4,
            [end / 1000]: 1,
          }),
          allTimeMaxStreak: 2,
          totalActiveDays: 2,
        },
      },
    }),
    query('userProfileUserQuestionProgressV2', {
      userProfileUserQuestionProgressV2: {
        numAcceptedQuestions: [
          { difficulty: 'MEDIUM', count: 1 },
          { difficulty: 'EASY', count: 2 },
          { difficulty: 'HARD', count: 0 },
        ],
      },
    }),
  ]
  const json = JSON.stringify({
    props: { pageProps: { dehydratedState: { queries } } },
  })
  const html =
    '<script id="__NEXT_DATA__" type="application/json">' + json + '</script>'
  const result = parseLeetCode(html, 'test')
  assert.equal(result.easy + result.medium + result.hard, 3)
  assert.equal(result.days.length, 365)
  assert.deepEqual(result.days.slice(-3), [
    { date: '2026-02-28', count: 0 },
    { date: '2026-03-01', count: 4 },
    { date: '2026-03-02', count: 1 },
  ])
  assert.throws(() => parseLeetCode(html, 'other'))
  assert.throws(() => parseLeetCode('<html></html>', 'test'))
})
