import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === 'dark',
  )

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    function sync() {
      const saved = localStorage.getItem('portfolio-theme')
      setDark(saved === 'dark' || (saved !== 'light' && system.matches))
    }
    function afterSystemChange() {
      try {
        sync()
      } catch {
        setDark(system.matches)
      }
    }
    system.addEventListener('change', afterSystemChange)
    window.addEventListener('storage', sync)
    return () => {
      system.removeEventListener('change', afterSystemChange)
      window.removeEventListener('storage', sync)
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content', dark ? '#101010' : '#ffffff',
    )
  }, [dark])

  function toggle() {
    setDark(!dark)
    try {
      localStorage.setItem('portfolio-theme', dark ? 'light' : 'dark')
    } catch {
      // The toggle still works for the current visit.
    }
  }

  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  const Icon = dark ? Sun : Moon
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <Icon size={19} aria-hidden="true" />
    </button>
  )
}
