import { useEffect, useState } from 'react'
import { isMuted, play, setMuted, subscribe } from '../lib/sfx'

/** Botón discreto para activar / silenciar los efectos de sonido. */
export function SoundToggle() {
  const [muted, setState] = useState(isMuted)
  useEffect(() => subscribe(setState), [])
  return (
    <button
      type="button"
      className="sound-toggle sfx-toggle"
      aria-pressed={!muted}
      aria-label={muted ? 'Activar efectos de sonido' : 'Silenciar efectos de sonido'}
      title={muted ? 'Efectos de sonido: desactivados' : 'Efectos de sonido: activados'}
      onClick={() => {
        const next = !muted
        setMuted(next)
        if (!next) window.setTimeout(() => play('click'), 30)
      }}
    >
      {/* Icono de "toque" con destellos: distinto del de la música ambiental */}
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3" />
        <circle cx="12" cy="12" r="2.2" />
        {muted && <path d="M5 19L19 5" />}
      </svg>
      <span className="sound-toggle__tag" aria-hidden="true">
        efectos
      </span>
    </button>
  )
}
