import { useRef, useState } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'
import { GiftIcon } from '../components/GiftIcon'
import { CloseButton, Overlay } from '../components/Overlay'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { gifts } from '../data/gifts'
import { asset } from '../lib/assets'
import { chapterById, giftsIntro } from '../data/site'
import { play } from '../lib/sfx'
import { Sprig } from '../components/Ornaments'

/** CAPÍTULO 04 — Ocho regalos, ocho razones. */
export function Gifts() {
  const meta = chapterById('regalos')
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="ch ch-gifts" aria-label={meta.title}>
      <div className="gifts-wrap">
        <ChapterHeader number={meta.number} title={giftsIntro.title} kicker={giftsIntro.kicker}>
          <p>{giftsIntro.text}</p>
        </ChapterHeader>

        <ol className="gifts">
          {gifts.map((g, i) => (
            <Reveal as="li" key={g.id} delay={i * 80} effect="rise">
              <button type="button" className={`gift ${g.sealed ? 'gift--sealed' : ''}`} onClick={() => {
                play('unfold')
                setOpen(i)
              }} aria-label={`Regalo ${g.number}: ${g.name}. Abrir tarjeta`}>
                <span className="gift__num">{g.number}</span>
                <span className="gift__art">
                  <GiftIcon name={g.icon} />
                </span>
                <span className="gift__name">{g.name}</span>
                <span className="gift__open">{g.sealed ? 'Sellado' : 'Abrir'}</span>
                {g.sealed && <span className="gift__seal" aria-hidden="true">✦</span>}
              </button>
            </Reveal>
          ))}
        </ol>
      </div>

      <GiftCard index={open} onClose={() => setOpen(null)} onStep={(d) => setOpen((c) => (c === null ? c : (c + d + gifts.length) % gifts.length))} />
    </section>
  )
}

function GiftCard({ index, onClose, onStep }: { index: number | null; onClose: () => void; onStep: (d: number) => void }) {
  const last = useRef(0)
  if (index !== null) last.current = index
  const g = gifts[last.current]
  const hasPhoto = Boolean(asset(g.photo))

  return (
    <Overlay
      open={index !== null}
      onClose={onClose}
      label={`Regalo ${g.number}: ${g.name}`}
      variant="cardview"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') onStep(1)
        if (e.key === 'ArrowLeft') onStep(-1)
      }}
    >
      <article className={`gift-card ${g.sealed ? 'gift-card--sealed' : ''}`} key={g.id}>
        <CloseButton onClick={onClose} label="Volver a los regalos" />
        <div className="gift-card__media">
          {hasPhoto ? (
            <Photo file={g.photo} alt={g.name} />
          ) : (
            // TODO: INCORPORAR FOTOGRAFÍA ORIGINAL del regalo (src/assets/gifts/)
            <div className="gift-card__ph" role="img" aria-label="Fotografía del regalo pendiente">
              <GiftIcon name={g.icon} />
              <span>Fotografía pendiente</span>
            </div>
          )}
        </div>
        <div className="gift-card__body">
          <p className="gift-card__num">Regalo {g.number} de {String(gifts.length).padStart(2, '0')}</p>
          <h3 className="gift-card__name">{g.name}</h3>
          <Sprig className="gift-card__sprig" />
          <p className="gift-card__meaning">{g.meaning}</p>
          <div className="gift-card__actions">
            <button type="button" className="icon-btn" onClick={() => onStep(-1)} aria-label="Regalo anterior">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Volver a los regalos
            </button>
            <button type="button" className="icon-btn" onClick={() => onStep(1)} aria-label="Regalo siguiente">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </article>
    </Overlay>
  )
}
