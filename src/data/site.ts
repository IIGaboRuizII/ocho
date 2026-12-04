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
 * Orden OBLIGATORIO de los capítulos. No cambies el orden ni agregues
 * capítulos principales nuevos. Los `id` se usan en la URL (#galeria).
 */
export const chapters = [
  { id: 'portada', number: '01', title: 'Portada' },
  { id: 'galeria', number: '02', title: 'Galería' },
  { id: 'historia', number: '03', title: 'Nuestra historia' },
  { id: 'canciones', number: '04', title: 'Ocho canciones' },
  { id: 'regalos', number: '05', title: 'Ocho regalos, ocho razones' },
  { id: 'video', number: '06', title: 'Video' },
  { id: 'carta', number: '07', title: 'Carta final' },
  { id: 'cuenta-regresiva', number: '08', title: 'Cuenta regresiva' },
] as const

/* ------------------------------------------------------------------ */
/* CAPÍTULO 01 — PORTADA                                               */
/* ------------------------------------------------------------------ */
export const cover = {
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO (título o nombre provisional)
  to: 'Para Paula',
  eyebrow: 'Una historia en ocho capítulos',
  title: 'Ocho',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO (introducción de demostración)
  intro:
    'Hay historias que no empiezan con una fecha exacta, sino con pequeños encuentros que, sin darnos cuenta, lo van cambiando todo. Esto es una invitación a recorrer algunos de esos momentos, despacio, como se lee una carta que se guarda.',
  question: '¿Por qué ocho?',
  cta: 'Comenzar el recorrido',
  stamp: 'MMXVII', // 2017 en números romanos
}

/* ------------------------------------------------------------------ */
/* CAPÍTULO 02 — GALERÍA (las fotos están en gallery.ts)                */
/* ------------------------------------------------------------------ */
export const galleryIntro = {
  title: 'Galería',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
  kicker: 'Momentos que quiero guardar',
  text: 'Algunas imágenes no necesitan explicación. Toca cualquiera para verla completa.',
  // Notas manuscritas decorativas entre las fotos (genéricas, no son recuerdos)
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
  notes: ['tú y yo', 'para guardar', 'nosotros', 'otra vez tú', 'sin prisa', 'siempre aquí'],
  ending: 'y las que faltan por tomar',
}

/* ------------------------------------------------------------------ */
/* CAPÍTULO 03 — NUESTRA HISTORIA (los hechos están en timeline.ts)     */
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
/* CAPÍTULO 04 — CANCIONES (las canciones están en songs.ts)            */
/* ------------------------------------------------------------------ */
export const songsIntro = {
  title: 'Ocho canciones',
  kicker: 'Lo que suena cuando pienso en ti',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
  text: 'Cada canción guarda algo. Toca una carátula para escucharla y leer su dedicatoria.',
  specialKicker: 'Y una canción aparte',
  playlistLabel: 'Escuchar la playlist completa',
}

/* ------------------------------------------------------------------ */
/* CAPÍTULO 05 — REGALOS (los regalos están en gifts.ts)                */
/* ------------------------------------------------------------------ */
export const giftsIntro = {
  title: 'Ocho regalos, ocho razones',
  kicker: 'La segunda capa de cada regalo',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
  text: 'Primero llegan a tus manos. Después, aquí, lo que significan. Toca una tarjeta para abrirla.',
}

/* ------------------------------------------------------------------ */
/* CAPÍTULO 06 — VIDEO (el enlace está en media.ts)                     */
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
