import { useEffect, useState } from 'react'
import { isAmbientMuted, setAmbientMuted, subscribeAmbient } from '../lib/ambient'

/** Botón discreto SOLO para la música ambiental (no afecta canciones ni video). */
export function AmbientToggle() {
  const [muted, setState] = useState(isAmbientMuted)
  useEffect(() => subscribeAmbient(setState), [])
  return (
    <button
      type="button"
      className="sound-toggle ambient-toggle"
      aria-pressed={!muted}
      aria-label={muted ? 'Activar música ambiental' : 'Silenciar música ambiental'}
      title={muted ? 'Música ambiental: desactivada' : 'Música ambiental: activada'}
      onClick={() => setAmbientMuted(!muted)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.5 9.5h3l4-3.5v12l-4-3.5h-3z" />
        {muted ? (
          <path d="M14.5 9.5l5 5M19.5 9.5l-5 5" />
        ) : (
          <>
            <path d="M14 9.2a4 4 0 0 1 0 5.6" />
            <path d="M16.6 6.8a7.4 7.4 0 0 1 0 10.4" />
          </>
        )}
      </svg>
      <span className="sound-toggle__tag" aria-hidden="true">
        música
      </span>
    </button>
  )
}
