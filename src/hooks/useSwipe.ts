import { useEffect, type RefObject } from 'react'

type Options = {
  onLeft: () => void
  onRight: () => void
  isLocked?: () => boolean
  threshold?: number
}

/**
 * Gestos horizontales sobre un elemento. Ignora:
 *  - gestos mayormente verticales (scroll),
 *  - toques que empiezan dentro de [data-swipe-ignore],
 *  - multitoque (pellizcos),
 *  - cualquier gesto mientras la navegación esté bloqueada.
 */
export function useSwipe(ref: RefObject<HTMLElement | null>, { onLeft, onRight, isLocked, threshold = 60 }: Options) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let startX = 0
    let startY = 0
    let startT = 0
    let ignore = true

    const onStart = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        ignore = true
        return
      }
      const target = e.target as Element | null
      ignore = Boolean(isLocked?.()) || Boolean(target?.closest('[data-swipe-ignore]'))
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
      startT = Date.now()
    }
    const onEnd = (e: TouchEvent) => {
      if (ignore || isLocked?.()) return
      const t = e.changedTouches[0]
      const dx = t.clientX - startX
      const dy = t.clientY - startY
      if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy) * 1.5 || Date.now() - startT > 900) return
      if (dx < 0) onLeft()
      else onRight()
    }
    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchend', onEnd)
    }
  }, [ref, onLeft, onRight, isLocked, threshold])
}
