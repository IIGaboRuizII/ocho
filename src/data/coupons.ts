/**
 * CUPONERA DE EXPERIENCIAS (regalo 03)
 * ------------------------------------------------------------------
 * Textos y códigos tal como los entregó Gabo. No corregir, resumir ni
 * cambiar los códigos: juntos, en orden, forman la frase escondida.
 *
 * Vigencias contadas desde la entrega: 8 de diciembre de 2026.
 */

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary'

export const deliveryDate = '8 de diciembre de 2026'

/** Fecha de vencimiento según la duración (sin inventar fechas para "para siempre") */
export const expiry: Record<string, string | null> = {
  '6 meses': '8 de junio de 2027',
  '1 año': '8 de diciembre de 2027',
  'Para siempre': null,
  'Sin fecha de vencimiento': null,
}

export const rarities: { id: Rarity; name: string; tagline: string }[] = [
  { id: 'common', name: 'Comunes', tagline: 'Pequeños privilegios para cualquier día.' },
  { id: 'rare', name: 'Raros', tagline: 'Planes que merecen un espacio especial.' },
  { id: 'epic', name: 'Épicos', tagline: 'Experiencias para consentirte como mereces.' },
  { id: 'legendary', name: 'Legendario', tagline: 'Una promesa que va más allá de un cupón.' },
]

export type Coupon = {
  number: string
  title: string
  text: string
  /** Cantidad de canjes, tal como se escribió */
  uses: string
  /** Validez, tal como se escribió */
  validity: string
  code: string
  rarity: Rarity
}

export const coupons: Coupon[] = [
  { number: '01', rarity: 'common', title: 'CAMBIAR PLATOS', text: 'Puedes cambiar tu comida por la mía. Sin preguntas, sin reclamos y sin negociaciones.', uses: '6 comidas.', validity: '1 año', code: 'YOU' },
  { number: '02', rarity: 'common', title: 'HELADO DE EMERGENCIA', text: 'Válido para un helado cuando el día esté feo, estés triste o simplemente quieras algo dulce.', uses: '6 veces.', validity: '6 meses', code: 'ARE' },
  { number: '03', rarity: 'common', title: 'MODO CONSENTIDA', text: 'Por un rato puedes exigir cariño, atención y mimos sin sentirte culpable.', uses: 'Sin límite de tiempo.', validity: 'Para siempre', code: 'MY' },
  { number: '04', rarity: 'common', title: 'CHOCO EMERGENCIA', text: 'Cuando necesites chocolate, yo me encargo. Porque algunos problemas se solucionan mejor con algo dulce.', uses: '12 veces.', validity: '1 año', code: 'FAVORITE' },
  { number: '05', rarity: 'common', title: 'SALTAR UN COMPROMISO', text: 'Hoy tienes permiso de cancelar un plan que no te apetezca.', uses: '3 veces.', validity: '6 meses', code: 'PERSON' },
  { number: '06', rarity: 'common', title: 'BESO EXTRA', text: 'Un beso adicional cuando quieras, donde quieras y sin necesidad de pedir explicaciones.', uses: 'Ilimitado.', validity: 'Para siempre', code: 'MY' },
  { number: '07', rarity: 'common', title: 'UN PEQUEÑO REGALO', text: 'Tienes derecho a una sorpresa pequeña elegida especialmente para ti. No necesitas una fecha especial para merecerla (Se razonable).', uses: '12 regalos', validity: '1 año', code: 'HOME' },
  { number: '08', rarity: 'common', title: 'TE LLEVO / TE RECOJO', text: 'Tu transporte personal está disponible. Yo me encargo de llevarte o recogerte cuando lo necesites.', uses: '6 trayectos.', validity: '1 año', code: 'MY' },
  { number: '09', rarity: 'common', title: 'HACER UN TREND', text: 'Hoy toca grabar ese trend que viste y quieres hacer. Prometo poner de mi parte.', uses: '1 video.', validity: '1 año', code: 'ADVENTURE' },
  { number: '10', rarity: 'common', title: 'LLAMADO DE EMERGENCIA', text: 'Si necesitas compañía, ayuda o simplemente escuchar mi voz, puedes llamarme. Aquí estoy.', uses: 'Cuando lo necesites.', validity: 'Para siempre', code: 'AND' },
  { number: '11', rarity: 'common', title: 'SALTAR UNA CHARLA', text: 'Por una vez puedes librarte de una charla, explicación o conversación que no tengas ganas de tener.', uses: '1 ocasión.', validity: '1 año', code: 'THE' },
  { number: '12', rarity: 'common', title: 'CAPRICHO REAL', text: 'Si se te antoja algo, tienes una oportunidad para pedirlo y yo intentaré hacerlo realidad (Se razonable).', uses: '1 capricho.', validity: '1 año', code: 'DREAM' },
  { number: '13', rarity: 'rare', title: 'NOCHE DE CINE ESPECIAL', text: 'Tú eliges la película, yo preparo el ambiente, las palomitas y la comida. Una noche dedicada exclusivamente a nosotros.', uses: '1 noche.', validity: '1 año', code: 'I' },
  { number: '14', rarity: 'rare', title: 'NOCHE DE PIZZA', text: 'Pizza, buena compañía y cero preocupaciones. Esta noche no hay que cocinar.', uses: '1 noche.', validity: '1 año', code: 'WILL' },
  { number: '15', rarity: 'rare', title: 'REGALO EN PRENDA', text: 'Tienes derecho a elegir una sola prenda que quieras y yo te la compro.', uses: '1 prenda.', validity: '1 año', code: 'CHOOSE' },
  { number: '16', rarity: 'rare', title: 'NOCHE DE JUEGOS', text: 'Una noche para competir, reírnos y descubrir quién de los dos tiene más espíritu competitivo, el ganador tiene un premio.', uses: '1 noche.', validity: '1 año', code: 'IN' },
  { number: '17', rarity: 'rare', title: 'CUPÓN SECRETO', text: 'No preguntes qué incluye. Solo guárdalo, preséntalo y déjate sorprender.', uses: '1 sorpresa.', validity: '1 año', code: 'EVERY' },
  { number: '18', rarity: 'rare', title: 'CENA EN UN RESTAURANTE', text: 'Una salida para disfrutar de una buena comida juntos. Esta vez yo invito y tú solo eliges qué ponerte.', uses: '1 cena.', validity: '1 año', code: 'LIFE' },
  { number: '19', rarity: 'epic', title: 'DÍA DE SPA O CONSENTIRTE', text: 'Un día para olvidarte de todo, relajarte y dejar que te consientan. Hoy la prioridad eres tú.', uses: '1 experiencia.', validity: '1 año', code: 'AND' },
  { number: '20', rarity: 'epic', title: 'GALA ROMÁNTICA', text: 'Una noche para arreglarnos, salir de lo cotidiano y vivir nuestra propia película romántica.', uses: '1 noche especial.', validity: '1 año', code: 'THE' },
  { number: '21', rarity: 'epic', title: 'REGALO ANHELADO', text: 'Ese regalo que llevas tiempo queriendo y que quizás no esperabas recibir. Cuéntame cuál es y lo haremos realidad. (se razonable)', uses: '1 regalo.', validity: '1 año', code: 'NEXT' },
  { number: '22', rarity: 'legendary', title: 'TU SUEÑO, MI MISIÓN', text: 'Cuéntame ese sueño que tanto deseas cumplir. Quiero acompañarte, apoyarte y hacer todo lo que esté a mi alcance para verlo convertirse en realidad.', uses: '1 sueño.', validity: 'Sin fecha de vencimiento', code: 'ONE' },
]

/** La frase escondida, exactamente como la escribió Gabo. Solo se muestra completa al descubrir los 22 códigos. */
export const hiddenPhrase = 'YOU ARE MY FAVORITE PERSON, MY HOME, MY ADVENTURE, AND THE DREAM I WILL CHOOSE IN EVERY LIFE AND THE NEXT ONE.'

export const couponTexts = {
  codeHint: 'Se abre cuando uses el cupón',
  // Confirmación antes de mostrar un código
  confirmTitle: '¿Ya usaste este cupón?',
  confirmText: 'El código solo se abre una vez que el cupón ha sido usado.',
  confirmYes: 'Sí, ya lo usé',
  confirmNo: 'Todavía no',
  progress: (found: number, total: number) => `${found} de ${total} códigos descubiertos`,
  revealCta: 'Leer la frase escondida',
  phraseTitle: 'La frase escondida',
  usesLabel: 'Canje',
  validityLabel: 'Validez',
  expiresLabel: 'Vence',
  noExpiry: 'No vence',
}
