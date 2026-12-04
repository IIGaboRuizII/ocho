import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'
import { DoodleHeart, Heart, Sparkle, Sprig } from '../components/Ornaments'
import { CloseButton, Overlay } from '../components/Overlay'
import { Reveal } from '../components/Reveal'
import { gallery, type GalleryPhoto } from '../data/gallery'
import sizes from '../data/photo-sizes.json'
import { chapters, galleryIntro } from '../data/site'
import { asset, thumb } from '../lib/assets'
import { play } from '../lib/sfx'

/**
 * GALERÍA — Álbum scrapbook.
 * Las fotos se muestran SIEMPRE completas: el marco toma la proporción real
 * de cada imagen (photo-sizes.json, generado por `npm run fotos`), así que
 * nunca hay recortes ni deformaciones.
 */

const sizeMap = sizes as Record<string, number[]>
const ratioOf = (p: GalleryPhoto) => {
  const s = sizeMap[p.file]
  return s ? s[0] / s[1] : 3 / 4
}
const pad = (n: number) => String(n).padStart(2, '0')

type Frame = 'polaroid' | 'print' | 'taped' | 'corners'
const FRAMES: Frame[] = ['polaroid', 'print', 'polaroid', 'taped', 'corners', 'polaroid', 'print']
const ROTS = [-2.4, 3.2, -3.8, 1.6, -1.1, 2.7, -2.9, 0.9, 3.6, -1.8]
const TAPES = ['tape-top', 'tape-corners', '', 'tape-top tape-alt', 'tape-side', '', 'tape-top']
/** Fotos por página del álbum */
const PAGE_SIZES = [3, 4, 3, 4, 3, 4, 3, 2]

function buildPages(photos: GalleryPhoto[]) {
  const pages: { photo: GalleryPhoto; index: number }[][] = []
  let i = 0
  let p = 0
  while (i < photos.length) {
    const n = PAGE_SIZES[p % PAGE_SIZES.length]
    pages.push(photos.slice(i, i + n).map((photo, k) => ({ photo, index: i + k })))
    i += n
    p += 1
  }
  return pages
}

const pages = buildPages(gallery)

/**
 * Ancho de cada foto según su proporción y su posición en la página.
 * Las horizontales ocupan más ancho; las verticales, menos (pero son altas).
 */
function widthFor(ratio: number, slot: number, desktop: boolean) {
  const landscape = ratio > 1.15
  const square = !landscape && ratio > 0.85
  if (desktop) {
    const base = landscape ? [52, 44, 48, 40] : square ? [36, 32, 34, 30] : [30, 26, 32, 27]
    return base[slot % base.length]
  }
  const base = landscape ? [94, 86, 90, 84] : square ? [74, 62, 70, 58] : [64, 44, 48, 52]
  return base[slot % base.length]
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const meta = chapters[1]
  const desktop = useIsDesktop()

  const show = (i: number) => {
    play('polaroid')
    setOpen(i)
  }
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d: number) => setOpen((cur) => (cur === null ? cur : (cur + d + gallery.length) % gallery.length)), [])

  return (
    <section className="ch ch-gallery" aria-label={meta.title}>
      <div className="album">
        <ChapterHeader number={meta.number} title={galleryIntro.title} kicker={galleryIntro.kicker} align="center">
          <p>{galleryIntro.text}</p>
        </ChapterHeader>

        {pages.map((page, p) => (
          <div key={p} className={`album-page album-page--${p % 3}`}>
            <span className="album-page__num hand" aria-hidden="true">
              {pad(p + 1)}
            </span>
            {p % 2 === 0 ? <Sprig className="album-page__sprig" /> : <Sparkle className="album-page__spark" />}

            <div className="album-page__items">
              {page.map(({ photo, index }, slot) => {
                const ratio = ratioOf(photo)
                const frame = FRAMES[index % FRAMES.length]
                const rot = ROTS[index % ROTS.length]
                const tape = frame === 'polaroid' && index % 3 === 2 ? '' : TAPES[index % TAPES.length]
                const style = {
                  '--w': `${widthFor(ratio, slot + p, desktop)}%`,
                  '--rot': `${rot}deg`,
                  '--ratio': ratio,
                  '--dy': `${desktop ? [0, 48, -16, 28][slot % 4] : [0, 18, -8, 12][slot % 4]}px`,
                } as CSSProperties
                return (
                  <Reveal key={photo.id} effect="drop" delay={slot * 140} className={`snap snap--${frame} ${tape}`} style={style}>
                    <button type="button" className="snap__btn" onClick={() => show(index)} aria-label={`Ver fotografía ${pad(index + 1)} completa`}>
                      <span className="snap__img" style={{ aspectRatio: String(ratio) }}>
                        <SnapImage photo={photo} />
                      </span>
                      {frame === 'polaroid' && <span className="snap__caption hand">{photo.date ?? photo.note ?? `n.º ${pad(index + 1)}`}</span>}
                      {frame === 'corners' && (
                        <>
                          <i className="corner corner--tl" />
                          <i className="corner corner--tr" />
                          <i className="corner corner--bl" />
                          <i className="corner corner--br" />
                        </>
                      )}
                    </button>
                  </Reveal>
                )
              })}

              {/* Nota manuscrita decorativa entre fotos */}
              <Reveal effect="ink" className={`album-note album-note--${p % 4}`} delay={300}>
                {p % 3 === 1 ? <DoodleHeart /> : <Heart filled className="album-note__heart" />}
                <span className="hand">{galleryIntro.notes[p % galleryIntro.notes.length]}</span>
              </Reveal>
            </div>
          </div>
        ))}

        <p className="album-end hand">
          <Heart filled /> {galleryIntro.ending}
        </p>
      </div>

      <Lightbox index={open} onClose={close} onStep={step} />
    </section>
  )
}

function SnapImage({ photo }: { photo: GalleryPhoto }) {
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

function useIsDesktop() {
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

/* ------------------------------------------------------------------ */
/* Vista ampliada: foto completa, con zoom opcional                     */
/* ------------------------------------------------------------------ */
function Lightbox({ index, onClose, onStep }: { index: number | null; onClose: () => void; onStep: (d: number) => void }) {
  const last = useRef(0)
  if (index !== null) last.current = index
  const photo = gallery[last.current]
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
      label={`Fotografía ${pad(last.current + 1)} de ${gallery.length}`}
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
              <span className="hand lightbox__num">n.º {pad(last.current + 1)}</span>
              {photo.date && <span className="lightbox__date">{photo.date}</span>}
              {photo.note && <span className="hand lightbox__note">{photo.note}</span>}
            </figcaption>
          </figure>
        </div>

        <div className="lightbox__bar">
          <button type="button" className="icon-btn lightbox__nav" onClick={() => onStep(-1)} aria-label="Fotografía anterior" disabled={zoom}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <span className="lightbox__count">
            {pad(last.current + 1)} / {gallery.length}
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
          <button type="button" className="icon-btn lightbox__nav" onClick={() => onStep(1)} aria-label="Fotografía siguiente" disabled={zoom}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </Overlay>
  )
}
