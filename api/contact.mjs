import { contact } from '../server/contact.mjs'

const handler = contact()

export default function (req, res) {
  const url = req.url?.replace(/^\/api\/contact\/?(?=\?|$)/, '') || ''
  req.url = url.startsWith('/') ? url : '/' + url
  return handler(req, res)
}
