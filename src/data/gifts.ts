/**
 * CAPÍTULO 05 — OCHO REGALOS, OCHO RAZONES
 * ------------------------------------------------------------------
 * Los significados son referencias iniciales y pueden reemplazarse.
 * Las fotos van en src/assets/gifts/ (p. ej. regalo-01.webp). Mientras
 * no existan, se muestra una ilustración marcada como "pendiente".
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

export type Gift = {
  id: string
  number: string
  name: string
  meaning: string
  photo?: string
  icon: GiftIcon
  sealed?: boolean
}

export const gifts: Gift[] = [
  {
    id: 'cofre',
    number: '01',
    name: 'Cofre joyero',
    // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
    meaning: 'Para guardar tus pequeños tesoros.',
    // TODO: INCORPORAR FOTOGRAFÍA ORIGINAL
    photo: 'gifts/regalo-01.webp',
    icon: 'chest',
  },
  {
    id: 'collar',
    number: '02',
    name: 'Collar de corazón',
    meaning: 'Un símbolo de cariño que puedas llevar contigo.',
    photo: 'gifts/regalo-02.webp',
    icon: 'necklace',
  },
  {
    id: 'cuponera',
    number: '03',
    name: 'Cuponera de experiencias',
    meaning: 'Vales para citas, masajes, desayunos, planes sorpresa y momentos juntos.',
    photo: 'gifts/regalo-03.webp',
    icon: 'coupons',
  },
  {
    id: 'libro',
    number: '04',
    name: 'Libro de razones',
    meaning: 'Un libro con razones concretas por las que te amo, te admiro y te elijo.',
    photo: 'gifts/regalo-04.webp',
    icon: 'book',
  },
  {
    id: 'caja-secreta',
    number: '05',
    name: 'Caja secreta',
    // No revelar el contenido.
    meaning: 'Una caja sellada que destaparemos después. Lo que guarda, por ahora, es un secreto.',
    photo: 'gifts/regalo-05.webp',
    icon: 'secret',
    sealed: true,
  },
  {
    id: 'web',
    number: '06',
    name: 'Una página web para ti',
    meaning: 'Una experiencia digital con fotografías, video, cartas, recuerdos y sorpresas.',
    photo: 'gifts/regalo-06.webp',
    icon: 'web',
  },
  {
    id: 'fotografia',
    number: '07',
    name: 'Una fotografía especial',
    meaning: 'Un retrato tuyo, de Elian y mío, enmarcado para conservarlo.',
    photo: 'gifts/regalo-07.webp',
    icon: 'frame',
  },
  {
    id: 'cita',
    number: '08',
    name: 'Una cita especial',
    meaning: 'Una noche preparada por mí para entregarte los regalos restantes y celebrar nuestra historia.',
    photo: 'gifts/regalo-08.webp',
    icon: 'date',
  },
]
