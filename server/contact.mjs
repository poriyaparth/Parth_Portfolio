import express from 'express'

const limits = { name: 100, email: 254, subject: 160, message: 5000 }
const defaultFrom = 'Portfolio Contact <onboarding@resend.dev>'
const defaultEndpoint = 'https://api.resend.com/emails'
const sendError = 'Unable to send your message. Please email me directly.'

export function contact({
  apiKey,
  to,
  from,
  endpoint = defaultEndpoint,
  fetchImpl = fetch,
} = {}) {
  const app = express()
  app.disable('x-powered-by')
  const clients = new Map()
  const parseJson = express.json({ limit: '32kb' })
  app.post(
    '/',
    (req, res, next) =>
      req.body !== undefined ? next() : parseJson(req, res, next),
    async (req, res) => {
    const entry = {}
    for (const [field, limit] of Object.entries(limits)) {
      const raw = req.body?.[field]
      if (typeof raw !== 'string' || !raw.trim() || raw.length > limit)
        return res.status(400).json({ error: 'Check the ' + field + ' field.' })
      entry[field] = raw.trim()
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(entry.email))
      return res.status(400).json({ error: 'Enter a valid email address.' })
    const key = (apiKey ?? process.env.RESEND_API_KEY ?? '').trim()
    const recipient = (to ?? process.env.CONTACT_TO_EMAIL ?? '').trim()
    const sender =
      (from ?? process.env.RESEND_FROM_EMAIL ?? '').trim() || defaultFrom
    if (!key || !recipient) {
      console.error('Contact email is not configured')
      return res.status(500).json({ error: sendError })
    }
    const now = Date.now()
    for (const [ip, window] of clients)
      if (window.end <= now) clients.delete(ip)
    const window = clients.get(req.ip) || { count: 0, end: now + 60_000 }
    if (++window.count > 5)
      return res
        .status(429)
        .json({ error: 'Please wait a minute before sending another message.' })
    clients.set(req.ip, window)
    const subject = entry.subject.replace(/[\r\n]+/g, ' ')
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + key,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: entry.email,
        subject: '[Portfolio] ' + subject,
        text: `From: ${entry.name} <${entry.email}>\n\n${entry.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) {
      console.error('Contact email failed', response.status)
      return res.status(500).json({ error: sendError })
    }
    res.status(201).json({ saved: true })
  },
  )
  app.use((err, _req, res, _next) => {
    if (err.status === 400 || err.status === 413)
      return res
        .status(err.status)
        .json({ error: 'Check your message and try again.' })
    console.error('Contact submission failed', err.code || err.name)
    res.status(500).json({ error: sendError })
  })
  return app
}
