import { activity } from './activity.mjs'
import express from 'express'
import { contact } from './contact.mjs'
const app = express()
app.disable('x-powered-by')
app.use((_req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff')
  res.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.set(
    'Content-Security-Policy',
    "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; connect-src 'self' https://api.github.com; object-src 'none'; base-uri 'none'; form-action 'self'",
  )
  next()
})
app.get('/api/activity', activity)
app.use('/api/contact', contact())
app.use(
  '/assets',
  express.static('dist/assets', { immutable: true, maxAge: '1y' }),
)
app.use(express.static('dist'))
app.listen(Number(process.env.PORT || 3000), '0.0.0.0', () =>
  console.log('Portfolio server ready'),
)
