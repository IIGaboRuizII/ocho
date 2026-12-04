import { useEffect, useState } from 'react'

export type Remaining = { days: number; hours: number; minutes: number; seconds: number; done: boolean }

function remaining(target: number, now: number): Remaining {
  const diff = Math.max(0, target - now)
  const total = Math.floor(diff / 1000)
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: diff === 0,
  }
}

/**
 * Cuenta regresiva hacia un instante UTC (ms). Se sincroniza con el
 * cambio de cada segundo. Al llegar a cero se detiene y queda en ceros:
 * no dispara nada más.
 */
export function useCountdown(targetMs: number): Remaining {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (Date.now() >= targetMs) {
      setNow(targetMs)
      return
    }
    let timer = 0
    const tick = () => {
      const t = Date.now()
      if (t >= targetMs) {
        setNow(targetMs)
        return // detenido para siempre
      }
      setNow(t)
      timer = window.setTimeout(tick, 1000 - (t % 1000) + 5)
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [targetMs])

  return remaining(targetMs, now)
}
