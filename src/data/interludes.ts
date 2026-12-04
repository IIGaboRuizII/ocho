/**
 * INTERLUDIOS FOTOGRÁFICOS
 * ------------------------------------------------------------------
 * Pantallas propias ENTRE capítulos. No son capítulos: no ocupan
 * posiciones en la barra de progreso (la barra se queda en el capítulo
 * al que acompañan) y se numeran como 1.1, 2.1, 3.1…
 *
 * `after`: el capítulo al que siguen. Si un capítulo tiene varios
 * interludios, se numeran 1.1, 1.2… en el orden de esta lista.
 *
 * `photos` usa los números de gallery.ts (foto-04 = 4). Cada foto aparece
 * una sola vez: las que se usan aquí NO se repiten en la galería final.
 * Para cambiar una foto, cambia su número aquí y la galería se ajusta sola.
 *
 * layout: 'trio' | 'film' | 'stack' | 'cinema' (composiciones distintas).
 * note: anotación manuscrita opcional (genérica, no es un recuerdo).
 */

import type { ChapterId } from './site'

export type InterludeLayout = 'trio' | 'film' | 'stack' | 'cinema'

export type Interlude = {
  after: ChapterId
  layout: InterludeLayout
  photos: number[]
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO (o dejar vacío)
  note?: string
}

export const interludes = {
  prologo: { after: 'portada', layout: 'trio', photos: [4, 2, 5] },
  historia: { after: 'historia', layout: 'film', photos: [9, 3, 11, 7], note: 'fotogramas sueltos' },
  canciones: { after: 'canciones', layout: 'stack', photos: [14, 20, 18], note: 'para no olvidar' },
  video: { after: 'video', layout: 'cinema', photos: [23, 13, 12] },
} satisfies Record<string, Interlude>

export type InterludeId = keyof typeof interludes

/** Números de foto ya usados en algún interludio. */
export const photosInInterludes = new Set(Object.values(interludes).flatMap((i) => i.photos))
