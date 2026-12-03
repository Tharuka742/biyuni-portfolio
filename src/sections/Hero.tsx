import { useEffect, useState } from 'react'
import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { ChevronDown, Download, Facebook, FolderGit2, Github, Linkedin, Pause, Play } from 'lucide-react'
import { Link } from 'react-router'
import { profile } from '../data/profile'
import { ExternalLink } from '../components/common/ExternalLink'
import { HeroPortrait } from '../components/ui/HeroPortrait'

const socialProfiles = [
  { name: 'GitHub', href: profile.github, Icon: Github },
  { name: 'Facebook', href: profile.facebook, Icon: Facebook },
  { name: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
]

export function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const title = profile.titles[titleIndex]

  useEffect(() => {
    if (reduceMotion || paused || profile.titles.length < 2) return
    const timer = window.setInterval(() => setTitleIndex((index) => (index + 1) % profile.titles.length), 3800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused])

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="shell hero-shell">
        <div className="hero-content">
          <div className="hero-copy">
            <p className="hero-greeting"><span aria-hidden="true" />{profile.greeting}</p>
            <h1 id="hero-title" tabIndex={-1}>{profile.name}</h1>
            <div className="hero-title-line">
              {profile.titles.length > 0 && <>
                <span className="sr-only">{profile.titles.join(', ')}</span>
                <span aria-hidden="true" className="title-marker">&gt;</span>
                <AnimatePresence initial={false} mode="wait">
                  <m.span key={title} aria-hidden="true" initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
                    transition={{ duration: 0.18 }}>{title}</m.span>
                </AnimatePresence>
                {!reduceMotion && profile.titles.length > 1 && (
                  <button className="title-toggle" type="button" onClick={() => setPaused(!paused)}
                    aria-label={paused ? 'Resume rotating titles' : 'Pause rotating titles'}>
                    {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                  </button>
                )}
              </>}
            </div>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-socials" role="group" aria-label="Social profiles">
              {socialProfiles.map(({ name, href, Icon }) => (
                <span className="hero-social" key={name}>
                  {href ? (
                    <ExternalLink className="icon-button hero-social-icon" href={href} aria-label={`${name} profile`}>
                      <Icon size={19} aria-hidden="true" />
                    </ExternalLink>
                  ) : (
                    <button className="icon-button hero-social-icon" type="button" aria-disabled="true"
                      aria-label={`${name} link coming soon`}>
                      <Icon size={19} aria-hidden="true" />
                    </button>
                  )}
                  <span className="hero-social-tooltip" aria-hidden="true">{href ? name : `${name} link coming soon`}</span>
                </span>
              ))}
            </div>
            <div className="hero-actions">
              <Link to="/#projects" className="button primary"><FolderGit2 size={18} aria-hidden="true" /> Explore my work</Link>
              {profile.cv ? (
                <a className="button secondary hero-cv" href={profile.cv} download>
                  <Download size={18} aria-hidden="true" /> Download CV
                </a>
              ) : (
                <button type="button" className="button secondary hero-cv" aria-label="Download CV (coming soon)" title="CV coming soon" disabled>
                  <Download size={18} aria-hidden="true" /> Download CV
                </button>
              )}
            </div>
          </div>
          <HeroPortrait />
        </div>
        <Link className="scroll-cue" to="/#about"><ChevronDown size={17} aria-hidden="true" /> Scroll to explore</Link>
      </div>
    </section>
  )
}
