import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { ChapterNav } from './components/ChapterNav'
import { Cover } from './chapters/Cover'
import { Gallery } from './chapters/Gallery'
import { Story } from './chapters/Story'
import { Songs } from './chapters/Songs'
import { Gifts } from './chapters/Gifts'
import { Video } from './chapters/Video'
import { Letter } from './chapters/Letter'
import { Countdown } from './chapters/Countdown'
import { InterludeScreen } from './components/Interlude'
import type { ChapterProps } from './chapters/types'
import { chapters, type ChapterId } from './data/site'
import { steps, stepOfChapter } from './data/steps'
import { enableAmbient } from './lib/ambient'
import { NavLockProvider, useNavLock } from './hooks/useNavLock'
import { useSwipe } from './hooks/useSwipe'
import { play } from './lib/sfx'

/** Componente visual y tono (claro/oscuro) de cada capítulo. */
const registry: Record<ChapterId, { Component: ComponentType<ChapterProps>; theme: 'light' | 'dark' }> = {
  portada: { Component: Cover, theme: 'light' },
  historia: { Component: Story, theme: 'light' },
  canciones: { Component: Songs, theme: 'light' },
  regalos: { Component: Gifts, theme: 'light' },
  video: { Component: Video, theme: 'dark' },
  carta: { Component: Letter, theme: 'light' },
  galeria: { Component: Gallery, theme: 'light' },
  'cuenta-regresiva': { Component: Countdown, theme: 'dark' },
}

/**
 * La primera visita (sin #) siempre empieza en la portada, para no
 * arruinar la sorpresa. El # de la URL solo recuerda el capítulo al recargar.
 */
function indexFromHash() {
  const id = window.location.hash.replace('#', '')
  const i = steps.findIndex((s) => s.hash === id)
  return i >= 0 ? i : 0
}

export default function App() {
  return (
    <NavLockProvider>
      <Experience />
    </NavLockProvider>
  )
}

function Experience() {
  const [index, setIndex] = useState(indexFromHash)
  const [leaving, setLeaving] = useState<{ index: number; dir: 1 | -1 } | null>(null)
  const [dir, setDir] = useState<1 | -1>(1)
  const stageRef = useRef<HTMLDivElement>(null)
  const { isLocked } = useNavLock()
  const indexRef = useRef(index)
  indexRef.current = index

  const go = useCallback((target: number) => {
    const from = indexRef.current
    if (target === from || target < 0 || target >= steps.length) return
    const d = target > from ? 1 : -1
    const step = steps[target]
    // Efecto suave solo al entrar en un capítulo (los interludios son silenciosos).
    if (step.kind === 'chapter') play(chapters[step.chapter].id === 'carta' ? 'letter' : 'page')
    // La música ambiental empieza (con un fundido lento) al dejar la portada.
    if (target > 0) enableAmbient()
    setDir(d)
    setLeaving({ index: from, dir: d })
    setIndex(target)
    window.history.replaceState(null, '', `#${step.hash}`)
  }, [])

  const next = useCallback(() => go(indexRef.current + 1), [go])
  const prev = useCallback(() => go(indexRef.current - 1), [go])

  // Quitar la capa saliente cuando termina su animación.
  useEffect(() => {
    if (!leaving) return
    const t = window.setTimeout(() => setLeaving(null), 750)
    return () => window.clearTimeout(t)
  }, [leaving])

  // Enfocar el título del capítulo nuevo (lectores de pantalla y teclado).
  useEffect(() => {
    const t = window.setTimeout(() => {
      const title = stageRef.current?.querySelector<HTMLElement>('.chapter-layer.is-current [data-chapter-title]')
      title?.focus({ preventScroll: true })
    }, 60)
    return () => window.clearTimeout(t)
  }, [index])

  // Teclado: flechas izquierda / derecha.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isLocked() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      const el = e.target
      if (el instanceof Element && el.closest('input, textarea, select, [contenteditable="true"]')) return
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isLocked, next, prev])

  // Si se entra directamente a un capítulo posterior, la ambientación
  // empieza con la primera interacción (nunca al cargar).
  useEffect(() => {
    const onFirst = () => {
      if (indexRef.current > 0) enableAmbient()
    }
    window.addEventListener('pointerdown', onFirst)
    window.addEventListener('keydown', onFirst)
    return () => {
      window.removeEventListener('pointerdown', onFirst)
      window.removeEventListener('keydown', onFirst)
    }
  }, [])

  // Gestos táctiles.
  useSwipe(stageRef, { onLeft: next, onRight: prev, isLocked })

  const goChapter = useCallback((chapter: number) => go(stepOfChapter(chapter)), [go])
  const theme = themeOf(index)

  return (
    <div className={`app theme-${theme}`}>
      <a className="skip-link" href="#main">
        Ir al contenido
      </a>
      <ChapterNav step={index} onPrev={prev} onNext={next} onGoChapter={goChapter} theme={theme} />
      <main id="main" className="stage" ref={stageRef}>
        {leaving && (
          <div className={`chapter-layer is-leaving dir-${leaving.dir > 0 ? 'fwd' : 'back'} ${kindClass(leaving.index)}`} aria-hidden="true" inert key={`leave-${leaving.index}`}>
            <StepView index={leaving.index} onNext={next} onPrev={prev} />
          </div>
        )}
        <div className={`chapter-layer is-current dir-${dir > 0 ? 'fwd' : 'back'} ${kindClass(index)}`} key={`ch-${index}`}>
          <StepView index={index} onNext={next} onPrev={prev} />
        </div>
      </main>
    </div>
  )
}

const kindClass = (i: number) => (steps[i].kind === 'interlude' ? 'is-interlude' : 'is-chapter')

function themeOf(i: number): 'light' | 'dark' {
  const step = steps[i]
  return step.kind === 'interlude' ? 'light' : registry[chapters[step.chapter].id].theme
}

/** Pinta un paso del recorrido: un capítulo o un interludio. */
function StepView({ index, onNext, onPrev }: { index: number } & ChapterProps) {
  const step = steps[index]
  if (step.kind === 'interlude') {
    return <InterludeScreen id={step.interlude} number={step.number} next={steps[index + 1]?.title} onNext={onNext} />
  }
  const { Component } = registry[chapters[step.chapter].id]
  return <Component onNext={onNext} onPrev={onPrev} />
}
