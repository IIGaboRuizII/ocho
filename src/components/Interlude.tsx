import type { CSSProperties, ReactNode } from 'react'
import { interludes, type InterludeId, type InterludeLayout } from '../data/interludes'
import { DoodleHeart, Sparkle, Sprig } from './Ornaments'
import { Lightbox, pad, photosByNumber, ratioOf, SnapImage, useIsDesktop, usePhotoViewer } from './PhotoViewer'
import { Reveal } from './Reveal'

/**
 * INTERLUDIO FOTOGRÁFICO — pantalla propia entre dos capítulos.
 * No es un capítulo: la barra de progreso se queda en el capítulo al que
 * acompaña y se numera 1.1, 2.1… Tocar una foto abre la vista ampliada
 * (capa aparte), nunca cambia de pantalla.
 */

type Frame = 'polaroid' | 'print' | 'taped' | 'corners'
/** s: tamaño relativo (el ancho real se ajusta a la proporción de la foto),
 *  x: margen izquierdo en %, y: desplazamiento vertical en px. */
type Slot = { s: number; x?: number; y?: number; rot?: number; z?: number; frame: Frame; tape?: string; order?: number }

const LAYOUTS: Record<Exclude<InterludeLayout, 'film'>, { desktop: Slot[]; mobile: Slot[] }> = {
  // Copia grande + polaroid + foto pegada con cinta
  trio: {
    desktop: [
      { s: 36, y: 34, rot: -1.8, frame: 'print', tape: 'tape-top' },
      { s: 32, x: -2.5, rot: 2.6, z: 2, frame: 'polaroid' },
      { s: 27, x: -2, y: 96, rot: -3.4, frame: 'taped', tape: 'tape-side' },
    ],
    mobile: [
      { s: 70, rot: -1.2, frame: 'print', tape: 'tape-top' },
      { s: 60, x: 2, y: -14, rot: 2.8, z: 2, frame: 'polaroid' },
      { s: 50, x: -1, y: 30, rot: -3, frame: 'taped', tape: 'tape-corners' },
    ],
  },
  // Montón de polaroids
  stack: {
    desktop: [
      { s: 28, y: 50, rot: -5, frame: 'polaroid' },
      { s: 34, x: -3, rot: 2.5, z: 2, frame: 'polaroid', tape: 'tape-top tape-alt' },
      { s: 29, x: -3, y: 70, rot: -2, z: 3, frame: 'polaroid' },
    ],
    mobile: [
      { s: 54, y: -10, rot: -4, frame: 'polaroid', order: 1 },
      { s: 66, rot: 2, z: 2, frame: 'polaroid', tape: 'tape-top tape-alt', order: 0 },
      { s: 44, x: -2, y: 18, rot: -2.5, z: 3, frame: 'polaroid', order: 2 },
    ],
  },
  // Escena central con dos polaroids a los lados (sobre fondo oscuro)
  cinema: {
    desktop: [
      { s: 30, y: 90, rot: -4, z: 2, frame: 'polaroid' },
      { s: 47, x: -2, rot: 0.8, frame: 'corners' },
      { s: 28, x: -2, y: 40, rot: 3.5, z: 2, frame: 'polaroid' },
    ],
    mobile: [
      { s: 62, y: -12, rot: -3.5, z: 2, frame: 'polaroid', order: 1 },
      { s: 72, rot: 0.6, frame: 'corners', order: 0 },
      { s: 52, x: -2, y: 24, rot: 3, z: 2, frame: 'polaroid', order: 2 },
    ],
  },
}

const widthOf = (s: number, ratio: number) => Math.min(96, Math.max(18, s * Math.sqrt(ratio)))

type Props = {
  id: InterludeId
  /** Numeración secundaria: 1.1, 2.1… */
  number: string
  /** Título de la pantalla siguiente (para el enlace "sigue") */
  next?: string
  onNext: () => void
}

export function InterludeScreen({ id, number, next, onNext }: Props) {
  const data = interludes[id]
  const photos = photosByNumber(data.photos)
  const desktop = useIsDesktop()
  const viewer = usePhotoViewer(photos.length)
  const note = 'note' in data ? data.note : undefined

  const snap = (i: number, frame: Frame, extra = '') => {
    const photo = photos[i]
    const ratio = ratioOf(photo)
    return (
      <button type="button" className="snap__btn" onClick={() => viewer.show(i)} aria-label={`Ver fotografía ${pad(photo.id)} completa`}>
        <span className="snap__img" style={{ aspectRatio: String(ratio) }}>
          <SnapImage photo={photo} />
        </span>
        {frame === 'polaroid' && <span className="snap__caption hand">{photo.date ?? photo.note ?? `n.º ${pad(photo.id)}`}</span>}
        {frame === 'corners' && (
          <>
            <i className="corner corner--tl" />
            <i className="corner corner--tr" />
            <i className="corner corner--bl" />
            <i className="corner corner--br" />
          </>
        )}
        {extra && <span className={extra} aria-hidden="true" />}
      </button>
    )
  }

  return (
    <section className={`ch ch-interlude interlude--${data.layout}`} aria-label={`Interludio ${number}`}>
      <div className="interlude">
      <p className="interlude__label" tabIndex={-1} data-chapter-title>
        <span aria-hidden="true" />
        Interludio <b>{number}</b>
        <span aria-hidden="true" />
      </p>

      {data.layout === 'film' ? (
        <FilmStrip count={photos.length} desktop={desktop} ratios={photos.map(ratioOf)} render={(i) => snap(i, 'print')} />
      ) : (
        <div className="interlude__items">
          {photos.map((photo, i) => {
            const slots = LAYOUTS[data.layout][desktop ? 'desktop' : 'mobile']
            const slot = slots[i % slots.length]
            const style = {
              '--w': `${widthOf(slot.s, ratioOf(photo))}%`,
              '--x': `${slot.x ?? 0}%`,
              '--dy': `${slot.y ?? 0}px`,
              '--rot': `${slot.rot ?? 0}deg`,
              zIndex: slot.z ?? 1,
              order: slot.order ?? i,
            } as CSSProperties
            return (
              <Reveal key={photo.id} effect="drop" delay={i * 160} className={`snap snap--${slot.frame} ${slot.tape ?? ''}`} style={style}>
                {snap(i, slot.frame)}
              </Reveal>
            )
          })}
        </div>
      )}

      {note && (
        <Reveal className={`interlude__note interlude__note--${data.layout}`} effect="ink" delay={500}>
          {data.layout === 'stack' ? <DoodleHeart /> : <Sparkle className="interlude__spark" />}
          <span className="hand">{note}</span>
        </Reveal>
      )}
      {data.layout === 'trio' && <Sprig className="interlude__sprig" />}

      {next && (
        <button type="button" className="interlude__next" onClick={onNext}>
          <span className="hand">sigue</span>
          <span className="interlude__next-title">{next}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      )}

      </div>
      <Lightbox photos={photos} index={viewer.open} onClose={viewer.close} onStep={viewer.step} />
    </section>
  )
}

/** Tira de película: todas las fotos a la misma altura, cada una con su ancho real. */
function FilmStrip({ count, desktop, ratios, render }: { count: number; desktop: boolean; ratios: number[]; render: (i: number) => ReactNode }) {
  const idx = Array.from({ length: count }, (_, i) => i)
  const rows = desktop ? [idx] : [idx.slice(0, 2), idx.slice(2)].filter((r) => r.length)
  return (
    <div className="film">
      {rows.map((row, r) => (
        <Reveal key={r} effect="rise" delay={r * 200} className={`film__strip film__strip--${r}`}>
          {row.map((i) => (
            <div key={i} className="film__frame" style={{ flexGrow: ratios[i], "--rot": "0deg" } as CSSProperties}>
              {render(i)}
            </div>
          ))}
        </Reveal>
      ))}
    </div>
  )
}
