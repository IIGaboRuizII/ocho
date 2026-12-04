import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { CloseButton, Overlay } from './Overlay'
import { gallery, type GalleryPhoto } from '../data/gallery'
import sizes from '../data/photo-sizes.json'
import { asset, thumb } from '../lib/assets'
import { play } from '../lib/sfx'

/**
 * Piezas compartidas por la galería y los interludios.
 * Las fotos se muestran SIEMPRE completas: el marco toma la proporción real
 * de cada imagen (photo-sizes.json, generado por `npm run fotos`).
 */

const sizeMap = sizes as Record<string, number[]>
export const ratioOf = (p: GalleryPhoto) => {
  const s = sizeMap[p.file]
  return s ? s[0] / s[1] : 3 / 4
}
export const pad = (n: number) => String(n).padStart(2, '0')

/** Fotos por número (los de gallery.ts), en el orden pedido. */
export const photosByNumber = (ids: number[]) =>
  ids.map((id) => gallery.find((p) => p.id === id)).filter((p): p is GalleryPhoto => Boolean(p))

export function SnapImage({ photo }: { photo: GalleryPhoto }) {
  const src = thumb(photo.file)
  if (!src) {
    return (
      <span className="snap__ph">
        <span>Fotografía pendiente</span>
      </span>
    )
  }
  return <img src={src} alt={photo.alt} loading="lazy" decoding="async" />
}

export function useIsDesktop() {
  const query = '(min-width: 900px)'
  const [desktop, setDesktop] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setDesktop(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return desktop
}

/** Estado de la vista ampliada para una lista de fotos. */
export function usePhotoViewer(count: number) {
  const [open, setOpen] = useState<number | null>(null)
  const show = useCallback((i: number) => {
    play('polaroid')
    setOpen(i)
  }, [])
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d: number) => setOpen((cur) => (cur === null ? cur : (cur + d + count) % count)), [count])
  return { open, show, close, step }
}

/* ------------------------------------------------------------------ */
/* Vista ampliada: foto completa, con zoom opcional                     */
/* ------------------------------------------------------------------ */
export function Lightbox({ photos, index, onClose, onStep }: { photos: GalleryPhoto[]; index: number | null; onClose: () => void; onStep: (d: number) => void }) {
  const last = useRef(0)
  if (index !== null) last.current = index
  const photo = photos[Math.min(last.current, photos.length - 1)]
  const src = asset(photo.file)
  const ratio = ratioOf(photo)
  const [zoom, setZoom] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => setZoom(false), [index])

  const toggleZoom = (e?: MouseEvent) => {
    const el = scroller.current
    const next = !zoom
    setZoom(next)
    if (next && el && e) {
      const rect = el.getBoundingClientRect()
      const fx = (e.clientX - rect.left) / rect.width
      const fy = (e.clientY - rect.top) / rect.height
      requestAnimationFrame(() => {
        el.scrollLeft = fx * el.scrollWidth - rect.width / 2
        el.scrollTop = fy * el.scrollHeight - rect.height / 2
      })
    }
  }

  return (
    <Overlay
      open={index !== null}
      onClose={onClose}
      label={`Fotografía ${pad(photo.id)}`}
      variant="ov-lightbox"
      onKeyDown={(e) => {
        if (zoom) return
        if (e.key === 'ArrowRight') onStep(1)
        if (e.key === 'ArrowLeft') onStep(-1)
      }}
    >
      <div
        className={`lightbox ${zoom ? 'is-zoomed' : ''}`}
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          if (!touch.current || zoom) return
          const dx = e.changedTouches[0].clientX - touch.current.x
          const dy = e.changedTouches[0].clientY - touch.current.y
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) onStep(dx < 0 ? 1 : -1)
          touch.current = null
        }}
      >
        <CloseButton onClick={onClose} label="Cerrar fotografía" />

        <div className="lightbox__stage" ref={scroller}>
          <figure className="lightbox__print" key={photo.id} style={{ '--ratio': ratio } as CSSProperties}>
            {src ? (
              <img
                src={src}
                alt={photo.alt}
                className="lightbox__img"
                onClick={toggleZoom}
                style={{ aspectRatio: String(ratio) }}
              />
            ) : (
              <div className="snap__ph lightbox__ph">
                <span>Fotografía pendiente</span>
              </div>
            )}
            <figcaption className="lightbox__caption">
              <span className="hand lightbox__num">n.º {pad(photo.id)}</span>
              {photo.date && <span className="lightbox__date">{photo.date}</span>}
              {photo.note && <span className="hand lightbox__note">{photo.note}</span>}
            </figcaption>
          </figure>
        </div>

        <div className="lightbox__bar">
          <button type="button" className="icon-btn lightbox__nav" onClick={() => onStep(-1)} aria-label="Fotografía anterior" disabled={zoom || photos.length < 2}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <span className="lightbox__count">
            {last.current + 1} / {photos.length}
          </span>
          {src && (
            <button type="button" className="icon-btn lightbox__nav" onClick={() => toggleZoom()} aria-label={zoom ? 'Reducir' : 'Ampliar'} aria-pressed={zoom}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6" />
                <path d="M20 20l-4.5-4.5M8.5 11h5" />
                {!zoom && <path d="M11 8.5v5" />}
              </svg>
            </button>
          )}
          <button type="button" className="icon-btn lightbox__nav" onClick={() => onStep(1)} aria-label="Fotografía siguiente" disabled={zoom || photos.length < 2}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </Overlay>
  )
}
