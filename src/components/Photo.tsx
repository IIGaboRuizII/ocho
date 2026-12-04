import { asset, thumb } from '../lib/assets'

type Props = {
  file?: string
  alt: string
  /** usar miniatura optimizada si existe */
  small?: boolean
  focus?: string
  className?: string
  /** texto del placeholder, p. ej. "Foto 07" */
  label?: string
  fit?: 'cover' | 'contain'
}

/**
 * Muestra una fotografía real si el archivo existe en src/assets.
 * Si no, muestra un placeholder claramente identificado.
 */
export function Photo({ file, alt, small, focus, className = '', label, fit = 'cover' }: Props) {
  const src = small ? thumb(file) : asset(file)
  if (!src) return <PhotoPlaceholder label={label} className={className} />
  return (
    <img
      className={`photo ${className}`}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: focus ?? 'center 30%', objectFit: fit }}
    />
  )
}

export function PhotoPlaceholder({ label, className = '', text = 'Fotografía pendiente' }: { label?: string; className?: string; text?: string }) {
  return (
    <div className={`photo photo--placeholder ${className}`} role="img" aria-label={`${text}${label ? `: ${label}` : ''}`}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="6" y="12" width="36" height="26" rx="3" />
        <circle cx="24" cy="25" r="7" />
        <path d="M17 12l3-5h8l3 5" />
      </svg>
      <span className="photo__ph-text">{text}</span>
      {label && <span className="photo__ph-label">{label}</span>}
    </div>
  )
}
