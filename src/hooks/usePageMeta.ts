import { useEffect } from 'react'
import { getSiteOrigin } from '../utils/siteMetadata'

export function usePageMeta(title: string, description: string, path?: string) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)

    const origin = getSiteOrigin(import.meta.env.VITE_SITE_URL)
    const setTag = (selector: string, attributes: Record<string, string>, enabled: boolean) => {
      document.querySelector(selector)?.remove()
      if (!enabled) return
      const node = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
      Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value))
      document.head.append(node)
    }

    const url = origin && path ? new URL(path, origin).href : ''
    setTag('link[rel="canonical"]', { rel: 'canonical', href: url }, Boolean(url))
    setTag('meta[property="og:url"]', { property: 'og:url', content: url }, Boolean(url))
    setTag('meta[name="robots"]', { name: 'robots', content: 'noindex' }, !path)
  }, [description, path, title])
}
