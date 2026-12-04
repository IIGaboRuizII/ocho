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
import type { ChapterProps } from './chapters/types'
import { chapters } from './data/site'
import { NavLockProvider, useNavLock } from './hooks/useNavLock'
import { useSwipe } from './hooks/useSwipe'
import { play } from './lib/sfx'

/** Componente visual y tono (claro/oscuro) de cada capítulo, en el mismo orden que `chapters`. */
const registry: { Component: ComponentType<ChapterProps>; theme: 'light' | 'dark' }[] = [
  { Component: Cover, theme: 'light' },
  { Component: Gallery, theme: 'light' },
  { Component: Story, theme: 'light' },
  { Component: Songs, theme: 'light' },
  { Component: Gifts, theme: 'light' },
  { Component: Video, theme: 'dark' },
  { Component: Letter, theme: 'light' },
  { Component: Countdown, theme: 'dark' },
]

/**
 * La primera visita (sin #) siempre empieza en la portada, para no
 * arruinar la sorpresa. El # de la URL solo recuerda el capítulo al recargar.
 */
function indexFromHash() {
  const id = window.location.hash.replace('#', '')
  const i = chapters.findIndex((c) => c.id === id)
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
    if (target === from || target < 0 || target >= chapters.length) return
    const d = target > from ? 1 : -1
    play(chapters[target].id === 'carta' ? 'letter' : 'page')
    setDir(d)
    setLeaving({ index: from, dir: d })
    setIndex(target)
    window.history.replaceState(null, '', `#${chapters[target].id}`)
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

  // Gestos táctiles.
  useSwipe(stageRef, { onLeft: next, onRight: prev, isLocked })

  const { Component: Current, theme } = registry[index]
  const Leaving = leaving ? registry[leaving.index].Component : null

  return (
    <div className={`app theme-${theme}`}>
      <a className="skip-link" href="#main">
        Ir al contenido
      </a>
      <ChapterNav index={index} onPrev={prev} onNext={next} onGo={go} theme={theme} />
      <main id="main" className="stage" ref={stageRef}>
        {Leaving && leaving && (
          <div className={`chapter-layer is-leaving dir-${leaving.dir > 0 ? 'fwd' : 'back'}`} aria-hidden="true" inert key={`leave-${leaving.index}`}>
            <Leaving onNext={next} onPrev={prev} />
          </div>
        )}
        <div className={`chapter-layer is-current dir-${dir > 0 ? 'fwd' : 'back'}`} key={`ch-${index}`}>
          <Current onNext={next} onPrev={prev} />
        </div>
      </main>
    </div>
  )
}
