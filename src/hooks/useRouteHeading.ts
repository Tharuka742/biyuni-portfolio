import { useLayoutEffect, useRef } from 'react'

export function useRouteHeading(page: string) {
  const heading = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
  }, [page])

  return heading
}
