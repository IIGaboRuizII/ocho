import { Sprig } from '../components/Ornaments'
import { cover } from '../data/site'
import { play } from '../lib/sfx'
import type { ChapterProps } from './types'

/** CAPÍTULO 01 — Portada: una carta que se despliega. */
export function Cover({ onNext }: ChapterProps) {
  return (
    <section className="ch ch-cover" aria-labelledby="cover-title">
      <div className="cover-stage">
        <article className="cover-letter">
          <span className="cover-letter__fold cover-letter__fold--top" aria-hidden="true" />
          <span className="cover-letter__fold cover-letter__fold--bottom" aria-hidden="true" />
          <span className="cover-letter__tape" aria-hidden="true" />
          <Sprig className="cover-letter__sprig cover-letter__sprig--tl" />
          <Sprig className="cover-letter__sprig cover-letter__sprig--br" />
          <span className="cover-letter__stamp" aria-hidden="true">
            <span>{cover.stamp}</span>
          </span>

          <div className="cover-letter__body">
            <p className="hand cover-to">{cover.to}</p>
            <p className="eyebrow eyebrow--center">{cover.eyebrow}</p>
            <h1 id="cover-title" className="cover-title" tabIndex={-1} data-chapter-title>
              {cover.title}
            </h1>
            <div className="ornament" aria-hidden="true">
              <span />
              <svg viewBox="0 0 24 24">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
              </svg>
              <span />
            </div>
            <p className="cover-intro">{cover.intro}</p>
            <p className="cover-question">{cover.question}</p>
            <button
              type="button"
              className="btn btn--primary cover-cta"
              onClick={() => {
                play('paper')
                onNext()
              }}
            >
              {cover.cta}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </article>
      </div>
    </section>
  )
}
