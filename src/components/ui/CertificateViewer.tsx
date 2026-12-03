import { useId, useRef, useState } from 'react'
import { Eye, X } from 'lucide-react'
import type { CertificatePhoto } from '../../types/portfolio'

export function CertificateViewer({ title, photo }: { title: string; photo: CertificatePhoto }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [isOpen, setIsOpen] = useState(false)
  const [failed, setFailed] = useState(false)

  function openCertificate() {
    dialog.current?.showModal()
    setFailed(false)
    setIsOpen(true)
  }

  return (
    <>
      <button type="button" className="button secondary certificate-trigger" aria-haspopup="dialog"
        aria-label={`View certificate for ${title}`} onClick={openCertificate}>
        <Eye size={17} aria-hidden="true" /> View certificate
      </button>
      <dialog ref={dialog} className="gallery-dialog certificate-dialog" aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}>
        <div className="certificate-heading">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="icon-button" aria-label="Close certificate"
            onClick={() => dialog.current?.close()}>
            <X size={19} aria-hidden="true" />
          </button>
        </div>
        {isOpen && (failed ? (
          <p className="gallery-unavailable" role="status">The certificate photo could not be loaded.</p>
        ) : (
          <figure>
            <img src={photo.src} alt={`Certificate for ${title}`}
              width={photo.width} height={photo.height} decoding="async" onError={() => setFailed(true)} />
            <figcaption>Certificate identifiers are redacted.</figcaption>
          </figure>
        ))}
      </dialog>
    </>
  )
}
