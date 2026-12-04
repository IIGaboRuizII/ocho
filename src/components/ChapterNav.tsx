import { chapters } from '../data/site'
import { SoundToggle } from './SoundToggle'

type Props = {
  index: number
  onPrev: () => void
  onNext: () => void
  onGo: (i: number) => void
  theme: 'light' | 'dark'
}

/** Indicador de progreso superior + botones anterior/siguiente. */
export function ChapterNav({ index, onPrev, onNext, onGo, theme }: Props) {
  const current = chapters[index]
  const next = chapters[index + 1]
  const prev = chapters[index - 1]
  return (
    <>
      <header className={`progress progress--${theme}`}>
        <nav aria-label="Capítulos">
          <ol className="progress__track">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  className={`progress__seg ${i < index ? 'is-past' : ''} ${i === index ? 'is-current' : ''}`}
                  onClick={() => onGo(i)}
                  aria-label={`Capítulo ${c.number}: ${c.title}`}
                  aria-current={i === index ? 'step' : undefined}
                >
                  <span />
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <p className="progress__label" aria-live="polite">
          <span className="progress__num">{current.number}</span>
          <span className="progress__title">{current.title}</span>
          <span className="progress__count">
            {current.number} / {String(chapters.length).padStart(2, '0')}
          </span>
          <SoundToggle />
        </p>
      </header>

      <div className={`chapter-nav chapter-nav--${theme}`}>
        <button
          type="button"
          className="chapter-nav__btn chapter-nav__btn--prev"
          onClick={onPrev}
          disabled={!prev}
          aria-label={prev ? `Capítulo anterior: ${prev.title}` : 'No hay capítulo anterior'}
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
          aria-label={next ? `Capítulo siguiente: ${next.title}` : 'Último capítulo'}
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
