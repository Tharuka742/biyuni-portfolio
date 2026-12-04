import { Link } from 'react-router'

export function Brand({ label }: { label: string }) {
  return (
    <Link className="brand" to="/#home" aria-label={`${label}, home`}>
      <span className="brand-type">{label}</span>
    </Link>
  )
}
