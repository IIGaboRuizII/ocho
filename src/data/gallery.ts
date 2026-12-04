/**
 * CAPÍTULO 07 — GALERÍA (créditos finales)
 * ------------------------------------------------------------------
 * 26 fotografías reales. Cómo incorporarlas:
 *   1. Copia los originales en  fotos-originales/  (raíz del proyecto),
 *      nombrados 01.jpg, 02.jpg ... 25.jpg (o .png / .heic convertido).
 *   2. Ejecuta:  npm run fotos
 *      Se generan versiones WebP optimizadas en src/assets/gallery/
 *      (foto-01.webp + foto-01-thumb.webp). Los originales no se tocan.
 *   3. La galería las mostrará automáticamente.
 *
 * Campos opcionales: date, note (se muestran al ampliar), focus (qué
 * parte de la foto conservar al recortar en miniatura, p. ej. 'center top').
 */

export type GalleryPhoto = {
  id: number
  file: string
  alt: string
  date?: string
  note?: string
  focus?: string
}

// Fotos incorporadas (26). Orden: fotos-originales/ORDEN.txt
// TODO: REEMPLAZAR CON TEXTO DEFINITIVO (alt, fechas y notas, si las hay)
export const gallery: GalleryPhoto[] = Array.from({ length: 26 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0')
  return {
    id: i + 1,
    file: `gallery/foto-${n}.webp`,
    alt: `Fotografía ${n} de Paula y Gabo`,
  }
})

/*
 * Para añadir fecha o nota a una foto concreta, edítala así:
 *   gallery[0].date = '10 de julio de 2019'
 *   gallery[0].note = 'Una nota corta'
 * o reemplaza el Array.from por una lista escrita a mano.
 */
