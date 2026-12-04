/**
 * Pequeñas ilustraciones de línea: corazones, ramitas florales, estrellas.
 * Decorativas (aria-hidden). Se colorean con `currentColor`.
 */

export function Heart({ className = '', filled = false }: { className?: string; filled?: boolean }) {
  return (
    <svg className={`orn orn-heart ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 20.5s-7.5-4.6-7.5-10.4A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.5c0 5.8-7.5 10.4-7.5 10.4z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </svg>
  )
}

/** Corazón dibujado a mano, un poco irregular. */
export function DoodleHeart({ className = '' }: { className?: string }) {
  return (
    <svg className={`orn orn-doodle ${className}`} viewBox="0 0 40 36" aria-hidden="true">
      <path d="M20 33C9 25 3 19 4 11.5 5 5.5 12 3 16.5 7.5c1.6 1.6 2.6 3.4 3.4 5 1-2.2 2.4-4.4 4.6-5.8 5-3.2 11.6.2 11.5 6.3-.1 7.6-7.7 13.6-16 20z" />
      <path d="M21.5 30.5c4-3 9-7.5 10.5-12" opacity=".5" />
    </svg>
  )
}

export function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg className={`orn orn-sparkle ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5c.6 4.6 2.4 7 7 9.5-4.6 2.5-6.4 4.9-7 9.5-.6-4.6-2.4-7-7-9.5 4.6-2.5 6.4-4.9 7-9.5z" />
    </svg>
  )
}

/** Ramita floral discreta. */
export function Sprig({ className = '' }: { className?: string }) {
  return (
    <svg className={`orn orn-sprig ${className}`} viewBox="0 0 120 40" aria-hidden="true">
      <path d="M4 30c22-2 44-10 66-20 14-6 28-7 46-4" />
      <path d="M26 26c-2-7 2-12 9-14-1 7-4 11-9 14z" />
      <path d="M44 20c0-8 5-12 12-12-2 7-6 10-12 12z" />
      <path d="M62 13c2-7 8-10 15-8-3 6-8 8-15 8z" />
      <path d="M36 25c6 2 11 1 15-4-6-2-11-1-15 4z" />
      <path d="M56 17c6 3 11 2 16-2-6-3-11-2-16 2z" />
      <circle cx="96" cy="6.5" r="3" />
      <circle cx="104" cy="9" r="2" />
    </svg>
  )
}

/** Separador ornamental: línea – corazón – línea, con ramitas. */
export function Flourish({ className = '' }: { className?: string }) {
  return (
    <div className={`flourish ${className}`} aria-hidden="true">
      <svg viewBox="0 0 220 24">
        <path d="M4 12c30 0 50-6 70-6 12 0 20 6 26 6M216 12c-30 0-50-6-70-6-12 0-20 6-26 6" />
        <path d="M110 18s-6-3.7-6-8.3a3.3 3.3 0 0 1 6-2 3.3 3.3 0 0 1 6 2c0 4.6-6 8.3-6 8.3z" className="flourish__heart" />
        <circle cx="86" cy="12" r="1.6" />
        <circle cx="134" cy="12" r="1.6" />
      </svg>
    </div>
  )
}
