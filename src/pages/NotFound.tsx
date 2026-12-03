import { FileQuestion } from 'lucide-react'
import { Link } from 'react-router'
import { profile } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { useRouteHeading } from '../hooks/useRouteHeading'

export default function NotFound() {
  usePageMeta(`Page not found — ${profile.name}`, 'This portfolio page could not be found.')
  const heading = useRouteHeading('not-found')

  return (
    <div className="shell error-page">
      <span className="section-icon"><FileQuestion size={27} aria-hidden="true" /></span>
      <p className="eyebrow">404</p>
      <h1 ref={heading} tabIndex={-1}>Page not found</h1>
      <p>The page may have moved. You can return home or browse the published projects.</p>
      <div className="hero-actions">
        <Link className="button primary" to="/#home">Back to home</Link>
        <Link className="button secondary" to="/#projects">Browse projects</Link>
      </div>
    </div>
  )
}
