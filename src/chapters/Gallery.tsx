import { useCallback, useRef, useState } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'
import { CloseButton, Overlay } from '../components/Overlay'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { gallery, type GalleryPhoto } from '../data/gallery'
import { chapters, galleryIntro } from '../data/site'

/**
 * Composición editorial: la galería se arma con bloques que se repiten
 * (protagonista, trío, instantáneas, panorámica, collage) en lugar de una
 * cuadrícula plana. Funciona con cualquier número de fotos.
 */
const PATTERN = [
  { kind: 'hero', size: 1 },
  { kind: 'trio', size: 3 },
  { kind: 'polaroids', size: 2 },
  { kind: 'wide', size: 1 },
  { kind: 'collage', size: 4 },
] as const

type Block = { kind: (typeof PATTERN)[number]['kind']; photos: { photo: GalleryPhoto; index: number }[] }

function buildBlocks(photos: GalleryPhoto[]): Block[] {
  const blocks: Block[] = []
  let i = 0
  let p = 0
  while (i < photos.length) {
    const { kind, size } = PATTERN[p % PATTERN.length]
    const slice = photos.slice(i, i + size).map((photo, k) => ({ photo, index: i + k }))
    blocks.push({ kind: slice.length < size && kind !== 'hero' ? 'trio' : kind, photos: slice })
    i += size
    p += 1
  }
  return blocks
}

const blocks = buildBlocks(gallery)
const pad = (n: number) => String(n).padStart(2, '0')

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const meta = chapters[1]

  const show = (i: number) => setOpen(i)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(
    (d: number) => setOpen((cur) => (cur === null ? cur : (cur + d + gallery.length) % gallery.length)),
    [],
  )

  return (
    <section className="ch ch-gallery" aria-label={meta.title}>
      <div className="gallery-wrap">
        <ChapterHeader number={meta.number} title={galleryIntro.title} kicker={galleryIntro.kicker}>
          <p>{galleryIntro.text}</p>
        </ChapterHeader>

        {blocks.map((block, b) => (
          <div key={b} className={`g-block g-block--${block.kind}`}>
            {block.photos.map(({ photo, index }, k) => (
              <Reveal key={photo.id} effect="photo" delay={k * 120} className={`g-item g-item--${k}`}>
                <button
                  type="button"
                  className={`g-photo ${block.kind === 'polaroids' ? 'g-photo--polaroid' : ''}`}
                  onClick={() => show(index)}
                  aria-label={`Ampliar fotografía ${pad(index + 1)} de ${gallery.length}`}
                >
                  <span className="g-photo__frame">
                    <Photo file={photo.file} alt={photo.alt} small focus={photo.focus} label={`Foto ${pad(index + 1)}`} />
                  </span>
                  {block.kind === 'polaroids' && (
                    <span className="hand g-photo__caption">{photo.date ?? photo.note ?? pad(index + 1)}</span>
                  )}
                </button>
              </Reveal>
            ))}
          </div>
        ))}

        <p className="hand gallery-end">{gallery.length} fotografías</p>
      </div>

      <Lightbox index={open} onClose={close} onStep={step} />
    </section>
  )
}

function Lightbox({ index, onClose, onStep }: { index: number | null; onClose: () => void; onStep: (d: number) => void }) {
  const last = useRef(0)
  if (index !== null) last.current = index
  const photo = gallery[last.current]
  const touch = useRef<{ x: number; y: number } | null>(null)

  return (
    <Overlay
      open={index !== null}
      onClose={onClose}
      label={`Fotografía ${pad(last.current + 1)} de ${gallery.length}`}
      variant="lightbox"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') onStep(1)
        if (e.key === 'ArrowLeft') onStep(-1)
      }}
    >
      <div
        className="lightbox"
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          if (!touch.current) return
          const dx = e.changedTouches[0].clientX - touch.current.x
          const dy = e.changedTouches[0].clientY - touch.current.y
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) onStep(dx < 0 ? 1 : -1)
          touch.current = null
        }}
      >
        <CloseButton onClick={onClose} label="Cerrar fotografía" />
        <figure className="lightbox__figure" key={photo.id}>
          <Photo file={photo.file} alt={photo.alt} fit="contain" label={`Foto ${pad(last.current + 1)}`} className="lightbox__img" />
          <figcaption className="lightbox__caption">
            <span className="lightbox__count">
              {pad(last.current + 1)} / {gallery.length}
            </span>
            {photo.date && <span className="lightbox__date">{photo.date}</span>}
            {photo.note && <span className="hand lightbox__note">{photo.note}</span>}
          </figcaption>
        </figure>
        <button type="button" className="icon-btn lightbox__nav lightbox__nav--prev" onClick={() => onStep(-1)} aria-label="Fotografía anterior">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" className="icon-btn lightbox__nav lightbox__nav--next" onClick={() => onStep(1)} aria-label="Fotografía siguiente">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </Overlay>
  )
}
