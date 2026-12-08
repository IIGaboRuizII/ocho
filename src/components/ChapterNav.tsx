import { chapters } from '../data/site'
import { steps } from '../data/steps'
import { AmbientToggle } from './AmbientToggle'
import { SoundToggle } from './SoundToggle'

type Props = {
  step: number
  onPrev: () => void
  onNext: () => void
  onGoChapter: (chapter: number) => void
  theme: 'light' | 'dark'
}

/**
 * Indicador de progreso superior + botones anterior/siguiente.
 * La barra muestra solo los 8 capítulos; en un interludio se queda en el
 * capítulo al que acompaña y el indicador muestra su número (1.1, 2.1…).
 */
export function ChapterNav({ step, onPrev, onNext, onGoChapter, theme }: Props) {
  const current = steps[step]
  const index = current.chapter
  const inInterlude = current.kind === 'interlude'
  const next = steps[step + 1]
  const prev = steps[step - 1]
  return (
    <>
      <header className={`progress progress--${theme}`}>
        <nav aria-label="Capítulos">
          <ol className="progress__track">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  className={`progress__seg ${i < index ? 'is-past' : ''} ${i === index ? 'is-current' : ''} ${i === index && inInterlude ? 'is-interlude' : ''}`}
                  onClick={() => onGoChapter(i)}
                  aria-label={`Capítulo ${c.number}: ${c.title}`}
                  aria-current={i === index ? 'step' : undefined}
                >
                  <span />
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <div className={`progress__label ${inInterlude ? 'is-interlude' : ''}`}>
          <p className="progress__now" aria-live="polite">
            <span className="progress__num">{current.number}</span>
            <span className="progress__title">{current.title}</span>
          </p>
          <span className="progress__count">
            {chapters[index].number} / {String(chapters.length).padStart(2, '0')}
          </span>
          <AmbientToggle />
          <SoundToggle />
        </div>
      </header>

      <div className={`chapter-nav chapter-nav--${theme} ${step === 0 ? "is-cover" : ""}`}>
        <button
          type="button"
          className="chapter-nav__btn chapter-nav__btn--prev"
          onClick={onPrev}
          disabled={!prev}
          aria-label={prev ? `Anterior: ${prev.title}` : 'No hay capítulo anterior'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          {prev && <span className="chapter-nav__hint">{prev.title}</span>}
        </button>
        <button
          type="button"
          className="chapter-nav__btn chapter-nav__btn--next"
          onClick={onNext}
          disabled={!next}
          aria-label={next ? `Siguiente: ${next.title}` : 'Último capítulo'}
        >
          {next && <span className="chapter-nav__hint">{next.title}</span>}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </>
  )
}
