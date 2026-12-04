import { useEffect, useState } from 'react'
import { isMuted, play, setMuted, subscribe } from '../lib/sfx'

/** Botón discreto para activar / silenciar los efectos de sonido. */
export function SoundToggle() {
  const [muted, setState] = useState(isMuted)
  useEffect(() => subscribe(setState), [])
  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={!muted}
      aria-label={muted ? 'Activar efectos de sonido' : 'Silenciar efectos de sonido'}
      title={muted ? 'Sonidos desactivados' : 'Sonidos activados'}
      onClick={() => {
        const next = !muted
        setMuted(next)
        if (!next) window.setTimeout(() => play('click'), 30)
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" />
        {muted ? (
          <path d="M16 9.5l5 5M21 9.5l-5 5" />
        ) : (
          <>
            <path d="M15.5 9a4 4 0 0 1 0 6" />
            <path d="M18 6.5a7.5 7.5 0 0 1 0 11" />
          </>
        )}
      </svg>
    </button>
  )
}
