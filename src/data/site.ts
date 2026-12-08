/**
 * CONTENIDOS GENERALES DEL SITIO
 * ------------------------------------------------------------------
 * Todo lo que aparece en pantalla y no pertenece a un capítulo con
 * archivo propio vive aquí: nombres de capítulos, portada, textos de
 * apoyo, cuenta regresiva y footer.
 *
 * Busca "TODO:" para encontrar los textos provisionales.
 */

export const site = {
  recipientName: 'Paula',
  documentTitle: 'Para Paula',
}

/**
 * Orden de los capítulos. La galería va al final, antes de la cuenta
 * regresiva. No agregues capítulos principales nuevos: los interludios
 * fotográficos (interludes.ts) son pantallas aparte que no cuentan como capítulo. Los `id` se usan en la URL (#galeria).
 */
export const chapters = [
  { id: 'portada', number: '01', title: 'El comienzo' },
  { id: 'historia', number: '02', title: 'Nuestra historia' },
  { id: 'canciones', number: '03', title: 'Nueve canciones' },
  { id: 'regalos', number: '04', title: 'Nueve regalos' },
  { id: 'video', number: '05', title: 'Un recuerdo en movimiento' },
  { id: 'carta', number: '06', title: 'Para mi pequeña Paula' },
  { id: 'galeria', number: '07', title: 'Nuestros recuerdos' },
  { id: 'cuenta-regresiva', number: '08', title: 'Un momento especial' },
] as const

export type ChapterId = (typeof chapters)[number]['id']

/** Datos de un capítulo por su id (número y título siguen el orden de arriba). */
export const chapterById = (id: ChapterId) => chapters.find((c) => c.id === id)!

/* ------------------------------------------------------------------ */
/* CAPÍTULO 01 — PORTADA                                               */
/* ------------------------------------------------------------------ */
export const cover = {
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO (título o nombre provisional)
  to: 'Para Paula',
  // Nueve años de historia (desde febrero de 2017), contados en ocho capítulos.
  eyebrow: 'Nueve años de historia, ocho capítulos',
  title: 'Nueve',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO (introducción de demostración)
  intro:
    'Hay historias que no empiezan con una fecha exacta, sino con pequeños encuentros que, sin darnos cuenta, lo van cambiando todo. Esto es una invitación a recorrer algunos de esos momentos, despacio, como se lee una carta que se guarda.',
  question: '¿Por qué nueve?',
  cta: 'Comenzar el recorrido',
  stamp: 'MMXVII', // 2017 en números romanos
}

/* ------------------------------------------------------------------ */
/* CAPÍTULO 07 — GALERÍA (créditos finales; fotos en gallery.ts)         */
/* ------------------------------------------------------------------ */
export const galleryIntro = {
  title: 'Nuestros recuerdos',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
  kicker: 'Momentos que quiero guardar',
  text: 'Algunas imágenes no necesitan explicación. Toca cualquiera para verla completa.',
  // Notas manuscritas decorativas entre las fotos (genéricas, no son recuerdos)
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
  notes: ['tú y yo', 'para guardar', 'nosotros', 'otra vez tú', 'sin prisa', 'siempre aquí'],
  ending: 'y las que faltan por tomar',
  // Botón que desplaza la galería sola, como los créditos de una película.
  playLabel: 'Ver como créditos',
  stopLabel: 'Detener',
  // Rótulos de créditos intercalados entre las fotos (genéricos, no son recuerdos).
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
  credits: [
    { role: 'Protagonistas', names: 'Paula y Gabo' },
    { role: 'Una historia de', names: 'G & P' },
    { role: 'Escenarios', names: 'Todos los lugares donde estuvimos juntos' },
    { role: 'Banda sonora', names: 'Nueve canciones' },
  ],
  end: { struck: 'Fin', hand: 'continuará…' },
}

/* ------------------------------------------------------------------ */
/* CAPÍTULO 02 — NUESTRA HISTORIA (los hechos están en timeline.ts)     */
/* ------------------------------------------------------------------ */
export const storyIntro = {
  title: 'Nuestra historia',
  kicker: 'Desde 2017',
  text: 'Elige una etapa para abrir sus recuerdos.',
  // Texto que aparece en una tarjeta cuando un recuerdo aún no tiene narración.
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO en cada recuerdo de timeline.ts
  narrationPlaceholder: 'Narración pendiente. Aquí irá una breve descripción de este recuerdo.',
  upcomingLabel: 'Próximamente',
  upcomingText: 'Este recuerdo todavía está por llegar.',
}

/* ------------------------------------------------------------------ */
/* CAPÍTULO 03 — CANCIONES (las canciones están en songs.ts)            */
/* ------------------------------------------------------------------ */
export const songsIntro = {
  title: 'Nueve canciones, nueve sentimientos',
  kicker: 'Lo que suena cuando pienso en ti',
  text: 'Paula, hay muchas cosas que quisiera decirte y no siempre encuentro las palabras adecuadas. Por eso elegí estas canciones. Cada una guarda algo que siento por ti, algo que admiro de ti o algo que quisiera que nunca olvidaras.',
  specialKicker: 'Una canción más',
  playlistLabel: 'Escuchar la playlist completa',
}

/* ------------------------------------------------------------------ */
/* CAPÍTULO 04 — REGALOS (los regalos están en gifts.ts)                */
/* ------------------------------------------------------------------ */
export const giftsIntro = {
  title: 'Nueve regalos, nueve razones',
  kicker: 'La segunda capa de cada regalo',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
  text: 'Primero llegan a tus manos. Después, aquí, lo que significan. Toca una tarjeta para abrirla.',
}

/* ------------------------------------------------------------------ */
/* CAPÍTULO 05 — VIDEO (el enlace está en media.ts)                     */
/* ------------------------------------------------------------------ */
export const videoIntro = {
  kicker: 'Capítulo 06',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
  title: 'Con mi voz',
  text: 'Antes de la carta, unas palabras que quise decirte en voz alta.',
  playLabel: 'Reproducir video',
}

/* ------------------------------------------------------------------ */
/* CAPÍTULO 08 — CUENTA REGRESIVA                                       */
/* ------------------------------------------------------------------ */
/**
 * ÚNICA fuente de la fecha objetivo. No se muestra en pantalla.
 * Fecha y hora son "hora de pared" en la zona indicada; el cálculo a
 * UTC se hace en src/lib/time.ts.
 *
 * Al llegar a cero el contador se detiene en ceros y no revela nada.
 */
export const countdown = {
  date: '2027-06-14',
  time: '19:00',
  timeZone: 'America/Bogota',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO (frase provisional)
  phrase:
    'No todos los días son especiales desde el principio. Algunos esperan a que llegue su momento.',
  labels: { days: 'días', hours: 'horas', minutes: 'minutos', seconds: 'segundos' },
}

/* ------------------------------------------------------------------ */
/* FOOTER                                                              */
/* ------------------------------------------------------------------ */
export const footer = {
  text: 'Hecho con amor',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO (iniciales)
  initials: 'G & P',
}
