import { useState, type FormEvent } from 'react'
import { ArrowUp, Send, MapPin, Check, ArrowUpRight } from 'lucide-react'
import { github, profile } from '../data'
import { Logo, Resume } from './Hero'
import { External, Title } from './Sections'

function Social() {
  return (
    <div className="flex gap-6">
      <External href={profile.linkedin}>LinkedIn</External>
      <External href={github}>GitHub</External>
    </div>
  )
}
function Form() {
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (loading) return
    const form = e.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    setError('')
    setLoading(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      if (!response.ok || !result.saved) {
        setError(result.error || 'Please check the fields and try again.')
        return
      }
      form.reset()
      setSent(true)
    } catch {
      setError(
        'Couldn’t confirm delivery. Please try again or email me directly.',
      )
    } finally {
      setLoading(false)
    }
  }
  return sent ? (
    <div className="confirmation" role="status">
      <Check size={32} />
      <h3>Message received.</h3>
      <p>
        Thanks for reaching out. I’ll reply to the email address you provided.
      </p>
      <button className="button mt-6" onClick={() => setSent(false)}>
        Send another message
      </button>
    </div>
  ) : (
    <form className="grid sm:grid-cols-2 gap-5" onSubmit={submit}>
      <label>
        Name
        <input
          name="name"
          autoComplete="name"
          maxLength={100}
          pattern=".*\S.*"
          required
        />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>
      <label className="sm:col-span-2">
        Subject
        <input name="subject" maxLength={160} pattern=".*\S.*" required />
      </label>
      <label className="sm:col-span-2">
        Message
        <textarea name="message" maxLength={5000} rows={5} required />
      </label>
      {error && (
        <p role="alert" className="sm:col-span-2">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="button primary justify-self-start"
      >
        {loading ? 'Sending…' : 'Send Message'} <Send size={16} />
      </button>
    </form>
  )
}
export function Contact() {
  return (
    <section id="contact" className="wrap section">
      <div className="split">
        <div className="contact-info">
          <Title label="07 / Contact">
            Have an Interesting Project or Opportunity?
          </Title>
          <a className="link" href={'mailto:' + profile.email}>
            {profile.email}
            <ArrowUpRight size={18} />
          </a>
          <div className="flex gap-2 items-center">
            <MapPin size={16} />
            {profile.location}
          </div>
          <Social />
          <Resume />
        </div>
        <Form />
      </div>
    </section>
  )
}
export function Footer() {
  return (
    <footer className="wrap flex justify-between items-center flex-wrap gap-6">
      <div>
        <Logo />
        <p>
          © {new Date().getFullYear()} · Designed &amp; Developed with
          curiosity.
        </p>
      </div>
      <Social />
      <a href="#top" className="link">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  )
}
