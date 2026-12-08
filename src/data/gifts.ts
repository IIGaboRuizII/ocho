/**
 * CAPÍTULO 04 — LOS NUEVE REGALOS DE PAULA
 * ------------------------------------------------------------------
 * Textos definitivos de Gabo (prompt maestro, diciembre de 2026).
 * No corregir ni reescribir.
 *
 * La vista inicial solo muestra número, nombre e ilustración; la frase,
 * la descripción y el contenido extra aparecen al abrir la tarjeta.
 *
 * Fotos: src/assets/gifts/ (p. ej. regalo-07.webp). Mientras no existan,
 * se muestra un marco "pendiente" (nunca una foto genérica).
 *
 * IMPORTANTE: la Caja secreta NO debe revelar su contenido.
 */

export type GiftIcon =
  | 'chest'
  | 'necklace'
  | 'coupons'
  | 'book'
  | 'secret'
  | 'web'
  | 'frame'
  | 'date'
  | 'chosen'

/** Contenido especial dentro de la tarjeta */
export type GiftExtra = 'coupons' | 'reasons' | 'photo' | 'reserved-photo'

/** Cada tarjeta se abre de una forma distinta */
export type GiftOpening = 'unfold' | 'rise' | 'tear' | 'book' | 'seal' | 'screen' | 'develop' | 'curtain' | 'ribbon'

export type Gift = {
  id: string
  number: string
  name: string
  /** Frase destacada */
  phrase: string
  /** Descripción completa (párrafos) */
  description: string[]
  photo?: string
  icon: GiftIcon
  sealed?: boolean
  extra?: GiftExtra
  opening: GiftOpening
}

export const gifts: Gift[] = [
  {
    id: 'cofre',
    number: '01',
    name: 'Cofre joyero',
    phrase: 'Para guardar tus pequeños tesoros.',
    description: [
      'Una vez me dijiste que te hacía falta un joyero y pensé: ¡qué buena forma de demostrarte que presto atención a las cosas que me cuentas y a esos pequeños detalles que a veces parecen insignificantes, pero que para mí no lo son!',
    ],
    // TODO: INCORPORAR FOTOGRAFÍA ORIGINAL
    photo: 'gifts/regalo-01.webp',
    icon: 'chest',
    opening: 'unfold',
  },
  {
    id: 'collar',
    number: '02',
    name: 'Collar de corazón',
    phrase: 'Un pedacito de mí que puedas llevar contigo.',
    description: [
      'Quería regalarte algo que pudieras llevar contigo y que, de alguna manera, representara todo el cariño que siento por ti. Un pequeño detalle para recordarte que eres la única que ha ganado ese lugar en mi corazón.',
    ],
    photo: 'gifts/regalo-02.webp',
    icon: 'necklace',
    opening: 'rise',
  },
  {
    id: 'cuponera',
    number: '03',
    name: 'Cuponera de experiencias',
    phrase: 'Pequeñas excusas para seguir creando recuerdos.',
    description: [
      'Una colección de pequeños planes, antojos y experiencias para compartir. Cada cupón tiene su propia fecha de vencimiento. ¡Úsalos y disfrutemos juntos!',
    ],
    photo: 'gifts/regalo-03.webp',
    icon: 'coupons',
    extra: 'coupons',
    opening: 'tear',
  },
  {
    id: 'libro',
    number: '04',
    name: 'Libro de razones',
    phrase: 'Todas esas cosas que me hacen elegirte.',
    description: [
      'A veces pienso que podría pasarme horas hablando de las cosas que me gustan de ti. Por eso quise reunir algunas de ellas en un solo lugar: desde los detalles más pequeños hasta esas cualidades que admiro tanto de ti.',
      'Para que nunca olvides lo especial que eres ante mis ojos, te dejo mi top 10 de razones favoritas:',
    ],
    photo: 'gifts/regalo-04.webp',
    icon: 'book',
    extra: 'reasons',
    opening: 'book',
  },
  {
    id: 'caja-secreta',
    number: '05',
    name: 'Caja secreta',
    phrase: 'La caja secreta.',
    // Se conserva el texto que ya existía. No revelar el contenido.
    description: ['Una caja sellada que destaparemos después. Lo que guarda, por ahora, es un secreto.'],
    photo: 'gifts/regalo-05.webp',
    icon: 'secret',
    sealed: true,
    opening: 'unfold', // se conserva la apertura que ya tenía
  },
  {
    id: 'web',
    number: '06',
    name: 'Una página web para ti',
    phrase: 'Nuestra historia, contada de una manera diferente.',
    description: [
      'Quería hacer algo que fuera mucho más que un regalo. Un pequeño universo donde pudiera reunir fotografías, recuerdos, palabras, canciones y momentos que forman parte de nosotros. Un lugar al que puedas volver cuando quieras recordar todo lo que significas para mí.',
    ],
    photo: 'gifts/regalo-06.webp',
    icon: 'web',
    opening: 'screen',
  },
  {
    id: 'fotografia',
    number: '07',
    name: 'Una fotografía especial',
    phrase: 'Un recuerdo de algo que también es importante para nosotros.',
    description: [
      'Busqué como loco y sin levantar sospechas una foto, porque quería que tuvieras un recuerdo de lo que podría llegar a ser tu futura familia. Casi me rindo, pero tu cumpleaños nos regaló la oportunidad de conseguir esa foto. Jajaja.',
    ],
    // TODO: INCORPORAR FOTOGRAFÍA ORIGINAL (la que entregue Gabo; se muestra completa, sin recortar)
    photo: 'gifts/regalo-07.webp',
    icon: 'frame',
    extra: 'photo',
    opening: 'develop',
  },
  {
    id: 'cita',
    number: '08',
    name: 'Una cita especial',
    phrase: 'Una noche para nosotros.',
    description: [
      'Quería preparar algo diferente: un momento sin prisas, sin distracciones y con muchas razones para sonreír. Una oportunidad para disfrutar de nosotros, celebrar nuestra historia y crear un recuerdo más de esos que algún día nos encantará volver a contar.',
    ],
    // TODO: INCORPORAR FOTOGRAFÍA DE LA CITA (marco reservado mientras tanto)
    photo: 'gifts/regalo-08.webp',
    icon: 'date',
    extra: 'reserved-photo',
    opening: 'curtain',
  },
  {
    id: 'escogido',
    number: '09',
    name: 'Un regalo escogido por ti',
    phrase: 'Porque también quería que eligieras algo que te hiciera ilusión.',
    description: [
      'Esta vez quería que tuvieras la oportunidad de escoger algo que realmente quisieras. Porque no todos los regalos tienen que ser una sorpresa; a veces también es bonito saber qué te hace ilusión y poder hacerlo realidad. Espero que lo disfrutes muchísimo, amor.',
    ],
    // No revelar ni inventar qué regalo elegirá Paula.
    icon: 'chosen',
    opening: 'ribbon',
  },
]

/* ------------------------------------------------------------------ */
/* LIBRO DE RAZONES — top 10                                           */
/* ------------------------------------------------------------------ */
/**
 * En la web solo se muestran los números (#52, #162…): la idea es que
 * Paula los busque en el libro físico. Los textos quedan aquí como
 * referencia, copiados tal cual del libro original.
 */
export const topReasons: { n: number; text: string }[] = [
  { n: 52, text: 'Porque no solo escogí una mujer, elegí una familia.' },
  { n: 162, text: 'Porque llegué tarde a tu historia, quiero ser parte de tu futuro.' },
  { n: 171, text: 'Porque nunca he dejado de creer que mereces un hogar lleno de paz.' },
  {
    n: 155,
    text: 'Porque me equivoqué al llamar decepción a cosas que merecían comprensión, y hoy quiero reparar con amor lo que alguna vez herí con mis palabras.',
  },
  { n: 172, text: 'Porque podría volver a empezar mi historia, volvería a buscarte.' },
  { n: 183, text: 'Porque espero que nunca dudes de que fuiste profundamente amada por mí.' },
  {
    n: 161,
    text: 'Porque, después de conocerte, ya no le pido a la vida una historia de amor diferente; solo le pido el tiempo suficiente para vivirla contigo.',
  },
  {
    n: 191,
    text: 'Porque después de conocerte de verdad —con tus fortalezas, tus heridas, tus virtudes y tus defectos— sigo pudiendo decir con certeza: te elijo.',
  },
  { n: 88, text: 'Porque si algún día miras hacia atrás, espero ser uno de tus mejores aciertos.' },
  { n: 192, text: 'Porque te amo.' },
]
