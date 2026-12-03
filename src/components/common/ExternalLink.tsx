import type { ComponentProps } from 'react'

type ExternalLinkProps = Omit<ComponentProps<'a'>, 'href' | 'target' | 'rel'> & { href: string }

export function ExternalLink({ href, ...props }: ExternalLinkProps) {
  return <a {...props} href={href} target="_blank" rel="noopener noreferrer" />
}
