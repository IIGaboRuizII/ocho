/**
 * Resuelve rutas de imágenes dentro de src/assets.
 * Si el archivo no existe todavía, devuelve undefined y los componentes
 * muestran un placeholder (sin peticiones fallidas ni errores 404).
 */
const files = import.meta.glob('../assets/**/*.{webp,jpg,jpeg,png,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export function asset(path?: string): string | undefined {
  if (!path) return undefined
  return files[`../assets/${path}`]
}

/** Miniatura generada por `npm run fotos` (foto-01-thumb.webp), si existe. */
export function thumb(path?: string): string | undefined {
  if (!path) return undefined
  return asset(path.replace(/\.(\w+)$/, '-thumb.$1')) ?? asset(path)
}
