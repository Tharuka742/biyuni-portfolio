import { defineConfig, loadEnv, type HtmlTagDescriptor } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { getSiteOrigin, siteDescription, siteTitle } from './src/utils/siteMetadata'

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd(), 'VITE_')
  const origin = getSiteOrigin(VITE_SITE_URL)

  return {
    plugins: [
      react(),
      tailwind(),
      {
        name: 'portfolio-metadata',
        transformIndexHtml() {
          const tags: HtmlTagDescriptor[] = [
            { tag: 'title', children: siteTitle.replaceAll('&', '&amp;').replaceAll('<', '&lt;') },
            { tag: 'meta', attrs: { name: 'description', content: siteDescription } },
            { tag: 'meta', attrs: { property: 'og:title', content: siteTitle } },
            { tag: 'meta', attrs: { property: 'og:description', content: siteDescription } },
          ]
          if (origin) {
            const href = `${origin}/`
            tags.push(
              { tag: 'link', attrs: { rel: 'canonical', href } },
              { tag: 'meta', attrs: { property: 'og:url', content: href } },
            )
          }
          return tags
        },
      },
    ],
  }
})
