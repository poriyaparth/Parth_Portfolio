import { About, Experience, Projects, Skills } from './components/Sections'
import Activity from './components/Activity'
import { Contact, Footer } from './components/Contact'
import { useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { Header, Hero } from './components/Hero'
import './style.css'
function App() {
  useLayoutEffect(() => {
    // A fragment may be resolved before React mounts its target.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Activity />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
