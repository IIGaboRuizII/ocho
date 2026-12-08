import { useEffect, useState } from 'react'
import { couponTexts as t, coupons, expiry, hiddenPhrase, rarities, type Coupon } from '../data/coupons'

const STORAGE_KEY = 'paula-coupon-codes'

function readFound(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return new Set(raw ? (JSON.parse(raw) as string[]) : [])
  } catch {
    return new Set()
  }
}

/**
 * Cuponera: los 22 cupones agrupados por rareza. Cada cupón esconde su
 * propio código; al tocarlo se descubre. Lo descubierto se recuerda en
 * este dispositivo. La frase completa solo aparece cuando están los 22.
 */
export function Coupons() {
  const [found, setFound] = useState<Set<string>>(readFound)
  const [phraseOpen, setPhraseOpen] = useState(false)
  const complete = found.size === coupons.length

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...found]))
    } catch {
      /* almacenamiento no disponible */
    }
  }, [found])

  const reveal = (n: string) => setFound((prev) => (prev.has(n) ? prev : new Set(prev).add(n)))

  return (
    <div className="coupons">
      {rarities.map((r) => {
        const list = coupons.filter((c) => c.rarity === r.id)
        return (
          <section key={r.id} className={`coupons__group coupons__group--${r.id}`} aria-label={r.name}>
            <header className="coupons__head">
              <span className={`coupons__gem coupons__gem--${r.id}`} aria-hidden="true" />
              <h4 className="coupons__rarity">{r.name}</h4>
              <p className="coupons__tagline">{r.tagline}</p>
            </header>
            <ol className="coupons__list">
              {list.map((c) => (
                <li key={c.number}>
                  <CouponTicket coupon={c} revealed={found.has(c.number)} onReveal={() => reveal(c.number)} />
                </li>
              ))}
            </ol>
          </section>
        )
      })}

      <div className={`coupons__phrase ${complete ? 'is-complete' : ''}`}>
        <p className="coupons__progress" aria-live="polite">
          {t.progress(found.size, coupons.length)}
        </p>
        <ol className="coupons__dots" aria-hidden="true">
          {coupons.map((c) => (
            <li key={c.number} className={found.has(c.number) ? 'is-found' : ''} />
          ))}
        </ol>
        {complete &&
          (phraseOpen ? (
            <div className="coupons__secret">
              <p className="coupons__secret-title">{t.phraseTitle}</p>
              <p className="coupons__secret-text">{hiddenPhrase}</p>
            </div>
          ) : (
            <button type="button" className="btn btn--primary coupons__reveal" onClick={() => setPhraseOpen(true)}>
              {t.revealCta}
            </button>
          ))}
      </div>
    </div>
  )
}

function CouponTicket({ coupon: c, revealed, onReveal }: { coupon: Coupon; revealed: boolean; onReveal: () => void }) {
  const due = expiry[c.validity]
  return (
    <article className={`coupon coupon--${c.rarity}`}>
      <div className="coupon__stub">
        <span className="coupon__no">N.º</span>
        <span className="coupon__num">{c.number}</span>
      </div>
      <div className="coupon__main">
        <h5 className="coupon__title">{c.title}</h5>
        <p className="coupon__text">{c.text}</p>
        <dl className="coupon__meta">
          <div>
            <dt>{t.usesLabel}</dt>
            <dd>{c.uses}</dd>
          </div>
          <div>
            <dt>{t.validityLabel}</dt>
            <dd>{c.validity}.</dd>
          </div>
          <div>
            <dt>{t.expiresLabel}</dt>
            <dd>{due ?? t.noExpiry}</dd>
          </div>
        </dl>
        <button
          type="button"
          className={`coupon__code ${revealed ? 'is-revealed' : ''}`}
          onClick={onReveal}
          aria-label={revealed ? `Código: ${c.code}` : `${t.codeHint} del cupón ${c.number}`}
          aria-pressed={revealed}
        >
          <span className="coupon__code-label">CODE</span>
          {revealed ? <span className="coupon__code-word">{c.code}</span> : <span className="coupon__code-hint">{t.codeHint}</span>}
        </button>
      </div>
    </article>
  )
}
