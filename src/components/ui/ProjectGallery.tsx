import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { ProjectImage } from '../../types/portfolio'

function Screenshot({ image, className }: { image: ProjectImage; className?: string }) {
  const [failedSource, setFailedSource] = useState<string>()
  if (failedSource === image.src) return <p className="gallery-unavailable">This image is currently unavailable.</p>

  return <img className={className} src={image.src} srcSet={image.srcSet} sizes="(max-width: 740px) 92vw, 900px"
    alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async"
    onError={() => setFailedSource(image.src)} />
}

export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const [active, setActive] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const image = images[active]

  function move(delta: number) {
    setActive((value) => (value + delta + images.length) % images.length)
  }

  if (!image) return <p className="detail-placeholder">Screenshots haven’t been added to this case study.</p>

  return (
    <>
      <ul className="gallery-grid">
        {images.map((entry, index) => (
          <li key={entry.src}>
            <button className="gallery-thumbnail" type="button" onClick={() => {
              setActive(index)
              dialog.current?.showModal()
            }}>
              <Screenshot image={entry} />
              <span>{entry.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog className="gallery-dialog" ref={dialog} aria-label="Project screenshot viewer" onKeyDown={(event) => {
        if (images.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }}>
        <div className="gallery-toolbar">
          <span aria-live="polite">{active + 1} / {images.length}</span>
          <button type="button" className="icon-button" onClick={() => dialog.current?.close()} aria-label="Close screenshot viewer"><X size={19} aria-hidden="true" /></button>
        </div>
        <figure>
          <Screenshot image={image} className="gallery-expanded" />
          <figcaption aria-live="polite">{image.caption}</figcaption>
        </figure>
        {images.length > 1 && <div className="gallery-controls">
          <button type="button" className="button secondary" onClick={() => move(-1)}><ChevronLeft size={18} aria-hidden="true" /> Previous image</button>
          <button type="button" className="button secondary" onClick={() => move(1)}>Next image <ChevronRight size={18} aria-hidden="true" /></button>
        </div>}
      </dialog>
    </>
  )
}
