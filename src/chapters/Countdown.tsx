import { useMemo } from 'react'
import { useCountdown } from '../hooks/useCountdown'
import { chapterById, countdown, footer } from '../data/site'
import { zonedDateTimeToUtcMs } from '../lib/time'
import { Flourish } from '../components/Ornaments'

/**
 * CAPÍTULO 08 — Cuenta regresiva (epílogo).
 * La fecha objetivo NO se muestra. Al llegar a cero queda en ceros,
 * sin revelar nada, hasta que se modifique el proyecto manualmente.
 */
export function Countdown() {
  const meta = chapterById('cuenta-regresiva')
  const target = useMemo(() => zonedDateTimeToUtcMs(countdown.date, countdown.time, countdown.timeZone), [])
  const r = useCountdown(target)

  const units = [
    { key: 'days', value: r.days, label: countdown.labels.days, min: 2 },
    { key: 'hours', value: r.hours, label: countdown.labels.hours, min: 2 },
    { key: 'minutes', value: r.minutes, label: countdown.labels.minutes, min: 2 },
    { key: 'seconds', value: r.seconds, label: countdown.labels.seconds, min: 2 },
  ]

  return (
    <section className={`ch ch-countdown ${r.done ? 'is-done' : ''}`} aria-label={meta.title}>
      <div className="countdown-glow" aria-hidden="true" />
      <div className="countdown-wrap">
        <p className="eyebrow eyebrow--light eyebrow--center">
          <span className="eyebrow__num">{meta.number}</span>
          <span className="eyebrow__rule" aria-hidden="true" />
          Epílogo
        </p>
        <h2 className="countdown-phrase" tabIndex={-1} data-chapter-title>
          {countdown.phrase}
        </h2>

        <div className="countdown" role="timer" aria-label={`Faltan ${r.days} días, ${r.hours} horas, ${r.minutes} minutos y ${r.seconds} segundos`}>
          {units.map((u, i) => (
            <div className="countdown__unit" key={u.key}>
              <Digits value={u.value} min={u.min} />
              <span className="countdown__label">{u.label}</span>
              {i < units.length - 1 && <span className="countdown__sep" aria-hidden="true">·</span>}
            </div>
          ))}
        </div>

        <Flourish className="countdown-flourish" />
      </div>

      <footer className="site-footer">
        <span>{footer.text}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
        </svg>
        <span className="site-footer__initials">{footer.initials}</span>
      </footer>
    </section>
  )
}

/** Cada dígito se anima al cambiar (rueda vertical suave). */
function Digits({ value, min }: { value: number; min: number }) {
  const str = String(value).padStart(min, '0')
  return (
    <span className="digits" aria-hidden="true">
      {str.split('').map((d, i) => (
        <span className="digit" key={`${str.length}-${i}`}>
          <span className="digit__val" key={d}>
            {d}
          </span>
        </span>
      ))}
    </span>
  )
}
