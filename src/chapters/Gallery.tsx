import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Heart, Sparkle } from '../components/Ornaments'
import { Lightbox, pad, ratioOf, SnapImage, usePhotoViewer } from '../components/PhotoViewer'
import { Reveal } from '../components/Reveal'
import { gallery } from '../data/gallery'
import { photosInInterludes } from '../data/interludes'
import { chapterById, galleryIntro } from '../data/site'
import type { ChapterProps } from './types'

/**
 * CAPÍTULO 07 — GALERÍA · Créditos finales.
 * Un recorrido de cierre por las fotos que no aparecieron en los interludios
 * (así ninguna se repite). Cada foto conserva su proporción original.
 */

const photos = gallery.filter((p) => !photosInInterludes.has(p.id))
const SIDES = ['left', 'right', 'center', 'right', 'left', 'center']
const ROTS = [-1.6, 1.4, -0.6, 2, -1.2, 0.8, -2, 1.1]
/** Cada cuántas fotos aparece un rótulo de créditos */
const CREDIT_EVERY = 3

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Gallery({ onNext }: ChapterProps) {
  const meta = chapterById('galeria')
  const viewer = usePhotoViewer(photos.length)
  const scrollRef = useRef<HTMLElement>(null)
  const [rolling, setRolling] = useState(false)
  const [canRoll] = useState(() => !reducedMotion())

  // "Ver como créditos": desplaza la galería despacio. Cualquier gesto la detiene.
  useEffect(() => {
    const el = scrollRef.current
    if (!rolling || !el) return
    let raf = 0
    let last = performance.now()
    let pos = el.scrollTop
    const speed = 42 // px por segundo
    const tick = (now: number) => {
      pos += ((now - last) / 1000) * speed
      last = now
      el.scrollTop = pos
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) {
        setRolling(false)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const stop = (e: Event) => {
      if (e.target instanceof Element && e.target.closest('.credits__play')) return
      setRolling(false)
    }
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    events.forEach((t) => window.addEventListener(t, stop, { passive: true }))
    return () => {
      cancelAnimationFrame(raf)
      events.forEach((t) => window.removeEventListener(t, stop))
    }
  }, [rolling])

  const credits = galleryIntro.credits
  return (
    <section className="ch ch-credits" aria-label={meta.title} ref={scrollRef}>
      <div className="credits-grain" aria-hidden="true" />
      <div className="credits">
        <header className="credits__head">
          <p className="eyebrow eyebrow--light eyebrow--center">
            <span className="eyebrow__num">{meta.number}</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            {meta.title}
          </p>
          <h2 className="credits__title" tabIndex={-1} data-chapter-title>
            {galleryIntro.kicker}
          </h2>
          <p className="credits__lead">{galleryIntro.text}</p>
          {canRoll && (
            <button type="button" className="credits__play" onClick={() => setRolling((r) => !r)} aria-pressed={rolling}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {rolling ? <path d="M8 6h3v12H8zM13 6h3v12h-3z" /> : <path d="M8 5.5v13l11-6.5z" />}
              </svg>
              {rolling ? galleryIntro.stopLabel : galleryIntro.playLabel}
            </button>
          )}
        </header>

        <ol className="reel">
          {photos.map((photo, i) => {
            const ratio = ratioOf(photo)
            const landscape = ratio > 1.15
            const side = landscape ? (i % 2 ? 'right' : 'left') : SIDES[i % SIDES.length]
            const style = {
              '--ratio': ratio,
              '--rot': `${ROTS[i % ROTS.length]}deg`,
            } as CSSProperties
            const credit = (i + 1) % CREDIT_EVERY === 0 ? credits[Math.floor(i / CREDIT_EVERY) % credits.length] : null
            const note = i % 4 === 1 ? galleryIntro.notes[Math.floor(i / 4) % galleryIntro.notes.length] : null
            return (
              <Fragment key={photo.id}>
                <Reveal
                  as="li"
                  effect="credit"
                  className={`reel__item reel__item--${side} ${landscape ? 'is-wide' : ratio > 0.85 ? 'is-square' : 'is-tall'}`}
                  style={style}
                >
                  <button type="button" className="reel__print" onClick={() => viewer.show(i)} aria-label={`Ver fotografía ${pad(photo.id)} completa`}>
                    <span className="snap__img" style={{ aspectRatio: String(ratio) }}>
                      <SnapImage photo={photo} />
                    </span>
                    <span className="reel__caption">
                      <span className="reel__num">n.º {pad(photo.id)}</span>
                      {note && <span className="hand reel__note">{note}</span>}
                    </span>
                  </button>
                </Reveal>
                {credit && (
                  <Reveal as="li" className="reel__credit" effect="credit" delay={150}>
                    <span className="reel__role">{credit.role}</span>
                    <span className="reel__names">{credit.names}</span>
                  </Reveal>
                )}
              </Fragment>
            )
          })}
        </ol>

        <Reveal className="credits__end" effect="credit">
          <Sparkle className="credits__spark" />
          <p className="credits__fin">
            <s>{galleryIntro.end.struck}</s>
            <span className="hand">{galleryIntro.end.hand}</span>
          </p>
          <p className="hand credits__ending">
            <Heart filled /> {galleryIntro.ending}
          </p>
          <button type="button" className="interlude__next credits__next" onClick={onNext}>
            <span className="hand">sigue</span>
            <span className="interlude__next-title">{chapterById('cuenta-regresiva').title}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </Reveal>
      </div>

      <Lightbox photos={photos} index={viewer.open} onClose={viewer.close} onStep={viewer.step} />
    </section>
  )
}
