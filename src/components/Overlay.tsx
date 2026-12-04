import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useLockWhile } from '../hooks/useNavLock'

type Props = {
  open: boolean
  onClose: () => void
  label: string
  children: ReactNode
  /** clase extra para variantes visuales (lightbox, sheet, card...) */
  variant?: string
  onKeyDown?: (e: KeyboardEvent) => void
}

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, video, [tabindex]:not([tabindex="-1"])'

/**
 * Capa modal accesible. Se monta fuera del escenario de capítulos, así que
 * sus toques nunca llegan al gesto de navegación principal. Además bloquea
 * la navegación por teclado mientras está abierta.
 */
export function Overlay({ open, onClose, label, children, variant = '', onKeyDown }: Props) {
  const [rendered, setRendered] = useState(open)
  const [closing, setClosing] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const keyRef = useRef(onKeyDown)
  keyRef.current = onKeyDown
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useLockWhile(rendered)

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement
      setRendered(true)
      setClosing(false)
    } else if (rendered) {
      setClosing(true)
      const t = window.setTimeout(() => {
        setRendered(false)
        setClosing(false)
        returnFocus.current?.focus?.()
      }, 280)
      return () => window.clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (!rendered || closing) return
    const dialog = dialogRef.current
    const first = dialog?.querySelector<HTMLElement>('[data-autofocus]') ?? dialog
    first?.focus({ preventScroll: true })

    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeRef.current()
        return
      }
      if (e.key === 'Tab' && dialog) {
        const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE))
        if (!items.length) return
        const firstEl = items[0]
        const lastEl = items[items.length - 1]
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault()
          lastEl.focus()
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault()
          firstEl.focus()
        }
        return
      }
      keyRef.current?.(e)
    }
    window.addEventListener('keydown', handler)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = prevOverflow
    }
  }, [rendered, closing])

  if (!rendered) return null

  return createPortal(
    <div
      className={`overlay ${variant} ${closing ? 'is-closing' : 'is-open'}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="overlay__dialog" role="dialog" aria-modal="true" aria-label={label} ref={dialogRef} tabIndex={-1}>
        {children}
      </div>
    </div>,
    document.body,
  )
}

export function CloseButton({ onClick, label = 'Cerrar' }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" className="icon-btn close-btn" onClick={onClick} aria-label={label} data-autofocus>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  )
}
