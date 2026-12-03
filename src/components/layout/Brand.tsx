import { CodeXml } from 'lucide-react'
import { Link } from 'react-router'
import { profile } from '../../data/profile'

export function Brand({ label }: { label?: string }) {
  return (
    <Link className="brand" to="/#home" aria-label={`${label ?? profile.name}, home`}>
      {label ? <span className="brand-type">{label}</span> : (
        <>
          <span className="brand-mark"><CodeXml size={20} aria-hidden="true" /></span>
          <span className="brand-type">{profile.monogram}<span>.</span></span>
        </>
      )}
    </Link>
  )
}
