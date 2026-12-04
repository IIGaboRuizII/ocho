/**
 * CAPÍTULO 03 — NUESTRA HISTORIA
 * ------------------------------------------------------------------
 * Etapas y acontecimientos. NO cambies fechas ni hechos.
 *
 * Campos opcionales de cada recuerdo (úsalos solo si tienes el material):
 *  - narration:     breve narración (TODO: REEMPLAZAR CON TEXTO DEFINITIVO)
 *  - photo:         ruta dentro de src/assets, p. ej. 'timeline/2019-07-10.webp'
 *  - gallery:       varias fotos ['timeline/a.webp', 'timeline/b.webp']
 *  - chatImage:     captura de Messenger u otra conversación
 *  - songId:        id de una canción de songs.ts (p. ej. 'todo-cambio')
 *  - videoUrl:      enlace a un video o clip
 *  - personalNote:  nota personal manuscrita
 *  - discreet:      el recuerdo se muestra cerrado; solo se lee al abrir la tarjeta
 *  - happensOn:     'AAAA-MM-DD'. Antes de ese día (hora de Bogotá) el
 *                   recuerdo se marca como "Próximamente".
 *  - upcomingTitle: título mientras el recuerdo todavía no ha ocurrido.
 */

export type TimelineEvent = {
  id: string
  date: string
  title: string
  note?: string
  narration?: string
  photo?: string
  gallery?: string[]
  chatImage?: string
  songId?: string
  videoUrl?: string
  personalNote?: string
  discreet?: boolean
  happensOn?: string
  upcomingTitle?: string
}

export type TimelineStage = {
  id: string
  years: string
  title: string
  description?: string
  events: TimelineEvent[]
}

export const timeline: TimelineStage[] = [
  {
    id: '2017',
    years: '2017',
    title: 'Cuando nuestras historias se cruzaron',
    events: [
      {
        id: '2017-02',
        date: 'Febrero de 2017',
        title: 'Llegué al barrio y nuestras historias comenzaron a cruzarse.',
      },
      {
        id: '2019-07-10',
        date: '10 de julio de 2019',
        title: 'La fotografía más antigua que conservo de nosotros.',
        // TODO: INCORPORAR FOTOGRAFÍA ORIGINAL (src/assets/timeline/2019-07-10.webp)
        photo: 'timeline/2019-07-10.webp',
      },
    ],
  },
  {
    id: '2022-2024',
    years: '2022 – 2024',
    title: 'Caminos diferentes',
    events: [
      { id: '2022', date: '2022', title: 'Me fui a la misión.' },
      {
        id: '2023',
        date: '2023',
        title: 'Nació Elian, un acontecimiento importante en tu historia y en la de tu familia.',
      },
      {
        id: '2023-12',
        date: 'Diciembre de 2023 – enero de 2024',
        title: 'Me escribiste por Messenger.',
        // TODO: INCORPORAR CAPTURA (opcional) → chatImage: 'timeline/messenger.webp'
      },
      { id: '2024-12', date: 'Diciembre de 2024', title: 'Regresé de la misión.' },
      { id: '2024-12-26', date: '26 de diciembre de 2024', title: 'Compartimos nuestro primer baile.' },
    ],
  },
  {
    id: '2025',
    years: '2025',
    title: 'Los recuerdos empiezan a multiplicarse',
    events: [
      { id: '2025-07-13', date: '13 de julio de 2025', title: 'Nos volvimos a ver en el día del asado.' },
      {
        id: '2025-08-08',
        date: '8 de agosto de 2025',
        title: 'Fuimos a la convención y nos sentamos juntos.',
      },
      {
        id: '2025-08-17',
        date: '17 de agosto de 2025',
        title: 'Compartimos un paseo por La Candelaria y Piscilago.',
      },
      {
        id: '2025-despues',
        date: 'Después de esos encuentros',
        title: 'Hablamos sobre lo que estaba pasando entre nosotros y decidimos no hacernos ilusiones.',
      },
      {
        id: '2025-salidas',
        date: 'En algún momento de 2025',
        title: 'Compartimos muchas salidas y momentos juntos.',
      },
      { id: '2025-10-11', date: '11–13 de octubre de 2025', title: 'Viajamos a Ibagué en moto.' },
      {
        id: '2025-11-07',
        date: '7 de noviembre de 2025',
        title: 'Nos dimos nuestro primer beso durante una pijamada.',
      },
      {
        id: '2025-11-23',
        date: '23 de noviembre de 2025',
        title: 'Nuestra primera pelea.',
        discreet: true,
      },
    ],
  },
  {
    id: '2025-2026',
    years: 'Diciembre 2025 – marzo 2026',
    title: 'Amor en silencio e intento de avanzar',
    description:
      'Una etapa de sentimientos que no siempre podían expresarse, de pausas, decisiones y de intentar seguir adelante sin dejar de sentir.',
    events: [],
  },
  {
    id: '2026',
    years: '2026',
    title: 'Elegirnos y construir algo juntos',
    events: [
      {
        id: '2026-03-07',
        date: '7 de marzo de 2026',
        title: 'Durante el campamento compartimos un arrunchis.',
      },
      {
        id: '2026-04',
        date: 'Abril de 2026',
        title: 'Hablamos sobre la posibilidad de estar juntos, pero decidimos darnos un poco más de tiempo.',
      },
      {
        id: '2026-05-16',
        date: '16 de mayo de 2026',
        title: 'Trabajamos en equipo durante la actividad NDH de los JAS.',
      },
      { id: '2026-06-02', date: '2 de junio de 2026', title: 'Comenzamos nuestro primer emprendimiento.' },
      { id: '2026-06-07', date: '7–8 de junio de 2026', title: 'El inolvidable arroz chino.' },
      { id: '2026-06-14', date: '14 de junio de 2026', title: 'Fuimos de campamento a Guatavita.' },
      { id: '2026-06-21', date: '21 de junio de 2026', title: 'Formalizamos nuestra relación.' },
      { id: '2026-08-01', date: '1 de agosto de 2026', title: 'Bailamos nuestro vals.' },
      { id: '2026-08-07', date: '7 de agosto de 2026', title: 'Compartimos la convención de los JAS.' },
      { id: '2026-08-14', date: '14 de agosto de 2026', title: 'Tuvimos nuestra primera cita oficial.' },
      {
        id: '2026-09-12',
        date: '12 de septiembre de 2026',
        title: 'Nuestra relación atravesó una ruptura.',
        discreet: true,
      },
      {
        id: '2026-10-23',
        date: '23 de octubre de 2026',
        title: 'Licencia no remunerada.',
        note: 'Un día libre que ambos nos dimos para compartir juntos como pareja.',
      },
      {
        id: '2026-10-31',
        date: '31 de octubre de 2026',
        title: 'Celebramos Halloween disfrazados juntos.',
      },
      { id: '2026-11-01', date: '1 de noviembre de 2026', title: 'Decidimos volver a intentarlo.' },
      { id: '2026-11-07', date: '7 de noviembre de 2026', title: 'Nos fuimos de viaje.' },
    ],
  },
  {
    id: '2026-12',
    years: 'Diciembre 2026',
    title: 'Los recuerdos que vienen',
    events: [
      {
        id: '2026-12-07',
        date: '7 de diciembre de 2026',
        title: 'Compartimos juntos el Día de las Velitas.',
        upcomingTitle: 'Compartiremos juntos el Día de las Velitas.',
        happensOn: '2026-12-07',
      },
      {
        id: '2026-12-08',
        date: '8 de diciembre de 2026',
        title: 'Celebramos el cumpleaños de mi princesa.',
        upcomingTitle: 'Celebraremos el cumpleaños de mi princesa.',
        happensOn: '2026-12-08',
      },
    ],
  },
]
