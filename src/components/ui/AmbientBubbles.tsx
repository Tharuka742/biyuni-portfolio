import { useRef, type CSSProperties } from 'react'
import { useInView } from 'motion/react'

const bubbles = [
  { left: 7, size: 25, drift: 22, duration: 24, delay: -10 },
  { left: 83, size: 48, drift: -30, duration: 31, delay: -16 },
  { left: 21, size: 34, drift: 19, duration: 28, delay: -18 },
  { left: 61, size: 18, drift: -26, duration: 22, delay: -5 },
  { left: 94, size: 26, drift: -16, duration: 26, delay: -19 },
  { left: 36, size: 58, drift: 38, duration: 33, delay: -7 },
  { left: 71, size: 34, drift: 23, duration: 30, delay: -22 },
  { left: 49, size: 20, drift: -14, duration: 24, delay: -16 },
]

export function AmbientBubbles({ paused = false }: { paused?: boolean }) {
  const container = useRef<HTMLDivElement>(null)
  const inView = useInView(container)

  return (
    <div ref={container} className="ambient-bubbles" aria-hidden="true" data-running={inView && !paused}>
      {bubbles.map(({ left, size, drift, duration, delay }) => (
        <span key={left} className="ambient-bubble" style={{
          left: `${left}%`,
          '--bubble-size': `${size}px`,
          '--bubble-drift': `${drift}px`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        } as CSSProperties} />
      ))}
    </div>
  )
}
