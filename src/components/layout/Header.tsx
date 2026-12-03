import { Menu, Moon, Sun, X } from 'lucide-react'
import { useContext, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ThemeContext } from '../../contexts/ThemeContext'
import { profile } from '../../data/profile'
import { primaryNavigation } from '../../utils/navigation'
import { Brand } from './Brand'

export function Header() {
  const location = useLocation()
  const atHome = location.pathname === '/'
  const [active, setActive] = useState('home')
  const [expanded, setExpanded] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const theme = useContext(ThemeContext)

  useEffect(() => {
    let frame = 0
    function measure() {
      const maximum = document.documentElement.scrollHeight - window.innerHeight
      if (progress.current) progress.current.style.transform = `scaleX(${maximum > 0 ? Math.min(1, window.scrollY / maximum) : 0})`
      if (!atHome) return

      const offset = Math.max(125, window.innerHeight * 0.2)
      let current = 'home'
      for (const section of primaryNavigation) {
        const node = document.getElementById(section.id)
        if (node && node.getBoundingClientRect().top <= offset) current = section.id
      }
      if (maximum > 0 && window.scrollY >= maximum - 2) current = 'contact'
      setActive(current)
    }

    function scheduleMeasure() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }

    const observer = new ResizeObserver(scheduleMeasure)
    observer.observe(document.body)
    window.addEventListener('scroll', scheduleMeasure, { passive: true })
    window.addEventListener('resize', scheduleMeasure)
    scheduleMeasure()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleMeasure)
      window.removeEventListener('resize', scheduleMeasure)
      cancelAnimationFrame(frame)
    }
  }, [atHome])

  useEffect(() => {
    if (!expanded) return
    function dismiss(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setExpanded(false)
      menuButton.current?.focus()
    }
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setExpanded(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [expanded])

  return (
    <header className="site-header" ref={header}>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <div className="header-inner shell" onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('a')) setExpanded(false)
      }}>
        <Brand label={profile.name.split(' ')[0]} />
        <nav id="site-navigation" aria-label="Main navigation" className={expanded ? 'nav-links is-open' : 'nav-links'}>
          {primaryNavigation.map(({ id, label }) => (
            <Link key={id} to={`/#${id}`} aria-current={atHome && active === id ? 'location' : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="header-controls">
          <button className="icon-button" type="button" onClick={theme?.toggleTheme}
            aria-label={theme?.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
            {theme?.theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
          </button>
          <button className="icon-button mobile-toggle" type="button" ref={menuButton}
            aria-label={expanded ? 'Close navigation' : 'Open navigation'} aria-expanded={expanded}
            aria-controls="site-navigation" onClick={() => setExpanded(!expanded)}>
            {expanded ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}
