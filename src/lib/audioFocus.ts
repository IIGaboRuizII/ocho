/**
 * PRIORIDAD DE AUDIO
 * Las canciones (Spotify) y el video avisan aquí cuando están sonando.
 * Mientras alguno suene, la música ambiental se apaga y los efectos no suenan.
 */
const active = new Set<string>()
const listeners = new Set<(busy: boolean) => void>()

export function setPriorityAudio(key: string, playing: boolean) {
  const before = active.size > 0
  if (playing) active.add(key)
  else active.delete(key)
  const now = active.size > 0
  if (now !== before) listeners.forEach((fn) => fn(now))
}

export const priorityAudioActive = () => active.size > 0

export function subscribePriority(fn: (busy: boolean) => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
