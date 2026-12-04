import { useEffect, useMemo, useRef, useState } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'
import { CloseButton, Overlay } from '../components/Overlay'
import { Photo } from '../components/Photo'
import { Interlude } from '../components/Interlude'
import type { ChapterProps } from './types'
import { Reveal } from '../components/Reveal'
import { countdown, chapterById, storyIntro } from '../data/site'
import { songs, specialSong } from '../data/songs'
import { timeline, type TimelineEvent, type TimelineStage } from '../data/timeline'
import { todayInZone } from '../lib/time'
import { play } from '../lib/sfx'

const isUpcoming = (e: TimelineEvent, today: string) => Boolean(e.happensOn && today < e.happensOn)

/** CAPÍTULO 02 — Línea del tiempo por etapas. */
export function Story({ onNext }: ChapterProps) {
  const meta = chapterById('historia')
  const [stageIndex, setStageIndex] = useState<number | null>(null)
  const [eventOpen, setEventOpen] = useState<TimelineEvent | null>(null)
  const scrollRef = useRef<HTMLElement>(null)
  // Fecha de hoy en Bogotá: decide qué recuerdos siguen siendo "próximos".
  const today = useMemo(() => todayInZone(countdown.timeZone), [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
    const heading = scrollRef.current?.querySelector<HTMLElement>('[data-stage-focus]')
    heading?.focus({ preventScroll: true })
  }, [stageIndex])

  const stage = stageIndex !== null ? timeline[stageIndex] : null

  return (
    <section className="ch ch-story" aria-label={meta.title} ref={scrollRef}>
      <div className="story-wrap">
        {stage === null ? (
          <div className="story-stages" key="stages">
            {/* Interludio I: la pausa entre la portada y la historia */}
            <Interlude id="prologo" className="interlude--prelude" />
            <ChapterHeader number={meta.number} title={storyIntro.title} kicker={storyIntro.kicker}>
              <p>{storyIntro.text}</p>
            </ChapterHeader>
            <ol className="stages">
              {timeline.map((s, i) => (
                <Reveal as="li" key={s.id} delay={i * 90} effect="rise">
                  <button type="button" className={`stage-card stage-card--${i % 3}`} onClick={() => {
                    play('click')
                    setStageIndex(i)
                  }}>
                    <span className="stage-card__index">{String(i + 1).padStart(2, '0')}</span>
                    <span className="stage-card__years">{s.years}</span>
                    <span className="stage-card__title">{s.title}</span>
                    <span className="stage-card__meta">
                      {s.events.length > 0
                        ? `${s.events.length} ${s.events.length === 1 ? 'recuerdo' : 'recuerdos'}`
                        : 'Una etapa sin fechas'}
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </button>
                </Reveal>
              ))}
            </ol>
            {/* Interludio II: pausa antes de las canciones */}
            <Interlude id="historia" next={{ label: chapterById('canciones').title, onClick: onNext }} />
          </div>
        ) : (
          <StageView
            key={stage.id}
            stage={stage}
            index={stageIndex!}
            today={today}
            onBack={() => setStageIndex(null)}
            onGo={setStageIndex}
            onOpen={(ev) => {
              play('click')
              setEventOpen(ev)
            }}
          />
        )}
      </div>

      <EventCard event={eventOpen} today={today} onClose={() => setEventOpen(null)} />
    </section>
  )
}

function StageView({
  stage,
  index,
  today,
  onBack,
  onGo,
  onOpen,
}: {
  stage: TimelineStage
  index: number
  today: string
  onBack: () => void
  onGo: (i: number) => void
  onOpen: (e: TimelineEvent) => void
}) {
  const prev = timeline[index - 1]
  const next = timeline[index + 1]
  return (
    <div className="stage-view">
      <button type="button" className="link-btn stage-view__back" onClick={onBack}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        Todas las etapas
      </button>

      <header className="stage-view__header">
        <p className="stage-view__years">{stage.years}</p>
        <h3 className="stage-view__title" tabIndex={-1} data-stage-focus>
          {stage.title}
        </h3>
      </header>

      {stage.description && (
        <Reveal as="blockquote" className="stage-view__quote" effect="ink">
          <p>{stage.description}</p>
        </Reveal>
      )}

      {stage.events.length > 0 && (
        <ol className="tl">
          {stage.events.map((e, i) => {
            const upcoming = isUpcoming(e, today)
            return (
              <Reveal as="li" key={e.id} className={`tl__item ${upcoming ? 'is-upcoming' : ''} ${e.discreet ? 'is-discreet' : ''}`} delay={Math.min(i, 4) * 70}>
                <span className="tl__dot" aria-hidden="true" />
                <button type="button" className="tl__card" onClick={() => onOpen(e)}>
                  <span className="tl__date">
                    {e.date}
                    {upcoming && <span className="badge">{storyIntro.upcomingLabel}</span>}
                  </span>
                  {e.discreet ? (
                    <span className="tl__title tl__title--sealed">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="5" y="10" width="14" height="10" rx="2" />
                        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                      </svg>
                      Un recuerdo guardado
                    </span>
                  ) : (
                    <span className="tl__title">{upcoming && e.upcomingTitle ? e.upcomingTitle : e.title}</span>
                  )}
                  {e.note && !e.discreet && <span className="tl__note">{e.note}</span>}
                  <span className="tl__open">Abrir</span>
                </button>
              </Reveal>
            )
          })}
        </ol>
      )}

      <nav className="stage-view__pager" aria-label="Etapas">
        {prev ? (
          <button type="button" className="link-btn" onClick={() => onGo(index - 1)}>
            ← {prev.years}
          </button>
        ) : (
          <span />
        )}
        {next ? (
          <button type="button" className="link-btn" onClick={() => onGo(index + 1)}>
            {next.years} →
          </button>
        ) : (
          <span />
        )}
      </nav>
    </div>
  )
}

function EventCard({ event, today, onClose }: { event: TimelineEvent | null; today: string; onClose: () => void }) {
  const last = useRef<TimelineEvent | null>(null)
  if (event) last.current = event
  const e = last.current
  if (!e) return null
  const upcoming = isUpcoming(e, today)
  const song = e.songId ? [...songs, specialSong].find((s) => s.id === e.songId) : undefined

  return (
    <Overlay open={event !== null} onClose={onClose} label={e.date} variant="sheet">
      <article className={`memory ${upcoming ? 'memory--upcoming' : ''}`}>
        <CloseButton onClick={onClose} />
        <p className="memory__date">{e.date}</p>
        <h3 className="memory__title">{upcoming && e.upcomingTitle ? e.upcomingTitle : e.title}</h3>
        {e.note && <p className="memory__note">{e.note}</p>}

        {e.photo && (
          <div className="memory__photo">
            <Photo file={e.photo} alt={e.title} label={e.date} />
          </div>
        )}
        {e.gallery && (
          <div className="memory__gallery">
            {e.gallery.map((g) => (
              <Photo key={g} file={g} alt={e.title} small />
            ))}
          </div>
        )}
        {e.chatImage && (
          <div className="memory__chat">
            <Photo file={e.chatImage} alt="Captura de la conversación" fit="contain" label="Captura" />
          </div>
        )}

        {upcoming ? (
          <p className="memory__text">{storyIntro.upcomingText}</p>
        ) : (
          <p className={`memory__text ${e.narration ? '' : 'is-placeholder'}`}>
            {e.narration ?? storyIntro.narrationPlaceholder}
          </p>
        )}

        {e.personalNote && <p className="hand memory__personal">{e.personalNote}</p>}
        {song && (
          <a className="memory__link" href={song.spotifyUrl} target="_blank" rel="noreferrer">
            ♪ {song.title} · {song.artist}
          </a>
        )}
        {e.videoUrl && (
          <a className="memory__link" href={e.videoUrl} target="_blank" rel="noreferrer">
            ▶ Ver clip
          </a>
        )}
      </article>
    </Overlay>
  )
}
