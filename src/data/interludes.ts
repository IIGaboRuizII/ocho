/**
 * INTERLUDIOS FOTOGRÁFICOS
 * ------------------------------------------------------------------
 * Pausas visuales que viven DENTRO de los capítulos (no son capítulos
 * ni cambian el indicador de progreso):
 *
 *   prologo    → al inicio de "Nuestra historia" (después de la portada)
 *   historia   → al final de "Nuestra historia" (antes de las canciones)
 *   canciones  → al final de "Ocho canciones" (antes de los regalos)
 *   video      → al final del video (antes de la carta)
 *
 * `photos` usa los números de gallery.ts (foto-04 = 4). Cada foto aparece
 * una sola vez: las que se usan aquí NO se repiten en la galería final.
 * Para cambiar una foto, cambia su número aquí y la galería se ajusta sola.
 *
 * layout: 'trio' | 'film' | 'stack' | 'cinema' (composiciones distintas).
 * note: anotación manuscrita opcional (genérica, no es un recuerdo).
 */

export type InterludeLayout = 'trio' | 'film' | 'stack' | 'cinema'

export type Interlude = {
  numeral: string
  layout: InterludeLayout
  photos: number[]
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO (o dejar vacío)
  note?: string
}

export const interludes = {
  prologo: { numeral: 'I', layout: 'trio', photos: [8, 4, 5] },
  historia: { numeral: 'II', layout: 'film', photos: [9, 3, 11, 7], note: 'fotogramas sueltos' },
  canciones: { numeral: 'III', layout: 'stack', photos: [14, 20, 18], note: 'para no olvidar' },
  video: { numeral: 'IV', layout: 'cinema', photos: [23, 13, 12] },
} satisfies Record<string, Interlude>

export type InterludeId = keyof typeof interludes

/** Números de foto ya usados en algún interludio. */
export const photosInInterludes = new Set(Object.values(interludes).flatMap((i) => i.photos))
