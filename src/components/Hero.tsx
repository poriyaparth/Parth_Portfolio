import { useEffect, useState, useRef } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Menu,
  X,
  MapPin,
  Layers,
  CodeXml,
  Braces,
  Radio,
} from 'lucide-react'
import { navigation, profile } from '../data'
import { ThemeToggle } from './ThemeToggle'

export function Logo() {
  return (
    <a href="#top" className="logo inline-flex items-center">
      <img src="/monogram.svg" alt="" width={34} height={27} />
      {profile.name}
    </a>
  )
}
export function Resume({ compact = false }) {
  return (
    <a
      className={'button ' + (compact ? 'compact' : '')}
      href={profile.resume}
      download
    >
      {compact ? 'Resume' : 'Download Resume'}
      <Download size={compact ? 16 : 17} />
    </a>
  )
}
export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'))
    function track() {
      const current = sections
        .filter(
          (el) => el.getBoundingClientRect().top < window.innerHeight * 0.38,
        )
        .pop()
      setActive(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 2
          ? 'contact'
          : current?.id || '',
      )
    }
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('keydown', close)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('keydown', close)
    }
  }, [open])
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) setOpen(false)
      }}
    >
      <div className="wrap bar flex items-center">
        <Logo />
        <span className="available flex items-center">
          <span />
          Available for Opportunities
        </span>
        <button
          ref={toggle}
          onClick={() => setOpen(!open)}
          className="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
          <span className="menu-status micro">Available for Opportunities</span>
          {navigation.map((label) => (
            <a
              key={label}
              className="navlink"
              href={'#' + label.toLowerCase()}
              aria-current={
                active === label.toLowerCase() ? 'location' : undefined
              }
            >
              {label}
            </a>
          ))}
          <Resume compact />
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
const clockFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})
function Clock() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return <time>{clockFormat.format(now)} IST</time>
}
const dashboard = [
  { Icon: CodeXml, label: 'Current focus', value: 'Full-Stack Development' },
  { Icon: Layers, label: 'Primary stack', value: 'MERN' },
  { Icon: Braces, label: 'Languages', value: 'JavaScript, Java, C++' },
  { Icon: Radio, label: 'Status', value: 'Open to Opportunities' },
]
export function Hero() {
  return (
    <div className="wrap">
      <section className="hero" aria-labelledby="title">
        <div className="intro">
          <div className="location micro flex items-center">
            <span>
              <MapPin size={15} />
              {profile.location}
            </span>
            <Clock />
          </div>
          <h1 id="title">
            Building Digital
            <br /> Experiences Through
            <br /> Code &amp; Problem Solving.
          </h1>
          <p>
            I’m <strong>{profile.name}</strong>, an Information Technology
            undergraduate and aspiring Software Engineer passionate about
            building scalable web applications, solving complex problems, and
            exploring emerging technologies.
          </p>
          <div className="actions flex flex-wrap items-center">
            <a href="#projects" className="button primary">
              Explore My Work <ArrowDown size={17} />
            </a>
            <Resume />
            <a href="#contact" className="link">
              Let’s Connect <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <img
          className="hero-portrait"
          src={profile.portrait}
          alt={`Portrait of ${profile.name}`}
          width={460}
          height={460}
          fetchPriority="high"
        />
      </section>
      <dl className="dashboard grid grid-cols-2 lg:grid-cols-4">
        {dashboard.map(({ Icon, label, value }) => (
          <div key={label}>
            <dt className="micro flex items-center gap-2">
              <Icon size={17} />
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
