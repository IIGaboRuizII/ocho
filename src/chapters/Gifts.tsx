import { useEffect, useRef, useState } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'
import { Coupons } from '../components/Coupons'
import { GiftIcon } from '../components/GiftIcon'
import { Heart, Sprig } from '../components/Ornaments'
import { CloseButton, Overlay } from '../components/Overlay'
import { Reveal } from '../components/Reveal'
import { gifts, topReasons, type Gift } from '../data/gifts'
import { chapterById, giftsIntro, storyIntro } from '../data/site'
import { asset } from '../lib/assets'
import { play } from '../lib/sfx'

/**
 * CAPÍTULO 04 — Los nueve regalos de Paula.
 * La vista inicial solo muestra las nueve tarjetas cerradas (número,
 * nombre e ilustración). Todo lo demás aparece al abrir cada tarjeta,
 * y cada una se abre a su manera.
 */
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
            <Reveal as="li" key={g.id} delay={i * 70} effect="rise" className={`gifts__item gifts__item--${g.id}`}>
              <button
                type="button"
                className={`gift gift--${g.id} ${g.sealed ? 'gift--sealed' : ''}`}
                onClick={() => {
                  play('unfold')
                  setOpen(i)
                }}
                aria-label={`Regalo ${g.number}: ${g.name}. Abrir tarjeta`}
              >
                <span className="gift__num">{g.number}</span>
                <span className="gift__art">
                  <GiftIcon name={g.icon} />
                </span>
                <span className="gift__name">{g.name}</span>
                <span className="gift__open">{g.sealed ? 'Sellado' : 'Abrir'}</span>
                {g.sealed && (
                  <span className="gift__seal" aria-hidden="true">
                    ✦
                  </span>
                )}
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
  const scroller = useRef<HTMLElement>(null)

  // Al pasar a otro regalo, la tarjeta vuelve arriba.
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [g.id])

  const wide = g.extra === 'coupons' || g.extra === 'reasons'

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
      <article
        ref={scroller}
        className={`gift-card gift-card--${g.id} open--${g.opening} ${g.sealed ? 'gift-card--sealed' : ''} ${wide ? 'gift-card--wide' : ''}`}
        key={g.id}
        data-swipe-ignore
      >
        <CloseButton onClick={onClose} label="Volver a los regalos" />
        <GiftMedia gift={g} />
        <div className="gift-card__body">
          <p className="gift-card__num">
            Regalo {g.number} de {String(gifts.length).padStart(2, '0')}
          </p>
          <h3 className="gift-card__name">{g.name}</h3>
          <Sprig className="gift-card__sprig" />
          <p className="gift-card__phrase">{g.phrase}</p>
          <div className="gift-card__desc">
            {g.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {g.extra === 'reasons' && <Reasons />}
          {g.extra === 'coupons' && <Coupons />}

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

/**
 * Cabecera visual de la tarjeta:
 *  - foto real si existe (completa, sin recortar),
 *  - marco reservado para las fotos que todavía no llegan (07 y 08),
 *  - o la ilustración del regalo.
 * Nunca se muestra una foto genérica en lugar de una real.
 */
function GiftMedia({ gift: g }: { gift: Gift }) {
  const src = asset(g.photo)
  const [ratio, setRatio] = useState<number | null>(null)

  if (src) {
    return (
      <div className={`gift-card__photo ${g.extra === 'photo' ? 'gift-card__photo--special' : ''}`}>
        <span className="gift-card__print">
          <img
            style={ratio ? { aspectRatio: String(ratio) } : undefined}
            src={src}
            alt={g.name}
            decoding="async"
            onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
          />
        </span>
      </div>
    )
  }

  if (g.extra === 'photo' || g.extra === 'reserved-photo') {
    return (
      <div className="gift-card__frame-wrap">
        <div className="gift-card__frame" role="img" aria-label={`${storyIntro.upcomingLabel}: fotografía de ${g.name.toLowerCase()}`}>
          <span className="gift-card__frame-tape" aria-hidden="true" />
          <span className="gift-card__frame-inner">
            <GiftIcon name={g.icon} />
          </span>
          <span className="hand gift-card__frame-caption">
            {storyIntro.upcomingLabel.toLowerCase()} <Heart filled className="gift-card__frame-heart" />
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="gift-card__art" aria-hidden="true">
      <GiftIcon name={g.icon} />
    </div>
  )
}

/** Libro de razones: el top 10, con el número original de cada razón. */
function Reasons() {
  return (
    <ol className="reasons">
      {topReasons.map((r, i) => (
        <li key={r.n} className="reasons__item" style={{ animationDelay: `${0.5 + i * 0.08}s` }}>
          <span className="reasons__rank">{i + 1}</span>
          <span className="reasons__body">
            <span className="reasons__tag">#{r.n}</span>
            <span className="reasons__text">{r.text}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}
