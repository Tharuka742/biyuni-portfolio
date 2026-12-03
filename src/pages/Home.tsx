import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router'
import { useReducedMotion } from 'motion/react'
import { usePageMeta } from '../hooks/usePageMeta'
import { About } from '../sections/About'
import { Certifications } from '../sections/Certifications'
import { Contact } from '../sections/Contact'
import { Education } from '../sections/Education'
import { Experience } from '../sections/Experience'
import { GitHub } from '../sections/GitHub'
import { Hero } from '../sections/Hero'
import { Projects } from '../sections/Projects'
import { Research } from '../sections/Research'
import { Skills } from '../sections/Skills'
import { siteDescription, siteTitle } from '../utils/siteMetadata'

export default function Home() {
  const { hash, key } = useLocation()
  const reduceMotion = useReducedMotion()
  usePageMeta(siteTitle, siteDescription, '/')

  useLayoutEffect(() => {
    if (!hash || hash === '#home') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (hash) document.getElementById('hero-title')?.focus({ preventScroll: true })
      return
    }

    const section = document.getElementById(hash.slice(1))
    if (!section) return
    section.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' })
    const heading = section.querySelector<HTMLElement>('h2')
    if (heading) {
      heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    }
  }, [hash, key, reduceMotion])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GitHub />
      <Education />
      <Experience />
      <Certifications />
      <Research />
      <Contact />
    </>
  )
}
