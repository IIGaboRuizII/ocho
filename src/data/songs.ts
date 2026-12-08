/**
 * CAPÍTULO 03 — NUEVE CANCIONES (ocho + «Sin miedo a nada», la novena)
 * ------------------------------------------------------------------
 * Enlaces reales de Spotify. Artistas y carátulas tomados de Spotify.
 * Textos definitivos de Gabo (4 de diciembre de 2026).
 *
 * Para cambiar una canción: reemplaza `spotifyUrl` (el id se extrae solo),
 * `title`, `artist` y `cover`.
 */

export type Song = {
  id: string
  number: string
  title: string
  artist: string
  spotifyUrl: string
  cover?: string
  /** Frase corta manuscrita */
  dedication: string
  /** Párrafos del texto */
  meaning: string[]
  /** Nota final opcional (en cursiva) */
  postscript?: string
  /** Texto citado (escrito en otro momento), antes de los párrafos finales */
  quote?: string[]
  /** Párrafos que siguen a la cita */
  afterword?: string[]
}

export const songs: Song[] = [
  {
    id: 'todo-cambio',
    number: '01',
    title: 'Todo Cambió',
    artist: 'Camila',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/4OyzSXRSadNQt5EMwASdap?si=6117eca43fdf40c7',
    cover: 'https://i.scdn.co/image/ab67616d00001e027e0721f90f91d37de250788f',
    dedication: "Desde que llegaste, muchas cosas dejaron de ser iguales.",
    meaning: [
      "No sé si alguna vez te has detenido a pensar en lo mucho que puedes cambiarle la vida a alguien. Tú lo hiciste con la mía. Llegaste y, sin darte cuenta, comenzaste a formar parte de mis pensamientos, mis recuerdos y mis días. Y aunque siempre estuviste allí y yo, de idiota, no lo noté, cuando finalmente lo hice, lo cambiaste todo. Hay personas que simplemente pasan por nuestra vida y otras que dejan una huella imposible de ignorar. Tú eres de esas personas para mí.",
    ],
  },
  {
    id: 'feliz-me-siento',
    number: '02',
    title: 'Feliz Me Siento',
    artist: 'Gunda Merced y Su Salsa Fever',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/0AR56gESaWxo357s1VXXN6?si=281c8ab1f840467c',
    cover: 'https://i.scdn.co/image/ab67616d00001e02d7017a0a2ffe0b537d5074e6',
    dedication: "Tu felicidad también se ha convertido en una de las mías.",
    meaning: [
      "Me encanta verte sonreír, verte emocionarte por las cosas que te gustan y descubrir esa versión tan bonita de ti cuando estás feliz (y no molesta conmigo, jajaja). Quiero verte cumplir tus sueños, celebrar tus logros y acompañarte incluso en los días más sencillos o difíciles. Porque si hay algo que deseo de corazón es que tengas muchísimos motivos para sonreír, amor. Ojalá pueda ser parte de muchos de ellos y, quién sabe, tal vez hacer que dejen de ser solo tuyos y se vuelvan nuestros.",
    ],
  },
  {
    id: 'secreto-de-amor',
    number: '03',
    title: 'Secreto de Amor',
    artist: 'El Mariana',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/7gaV5k2kXpC2ATHQI8eFJJ?si=374c771e4df848b7',
    cover: 'https://i.scdn.co/image/ab67616d00001e021b4041f170a67ffa74cb8846',
    dedication: "¡Qué adrenalina!",
    meaning: [
      "Tú sabes por qué esta canción. Parece una broma, pero no lo es. Y aunque siempre hubo un límite, bueno... más bien unas letras pequeñas entre nuestra relación, me encanta esa complicidad tan extraordinaria que siempre hubo entre nosotros. Hay una química innegable, amor.",
      "¡Qué época tan complicada! Yo quería irme de tu lado, pero tú no me soltabas. Y la verdad, a pesar de todo, me gustaba, aunque ya sabes... a alguien debíamos respeto. Jajajaja.",
    ],
  },
  {
    id: 'como-amigo-como-amante',
    number: '04',
    title: 'Como amigo, como amante',
    artist: 'Rafu Warner',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/47dHahTMKID6gjd5k7lB8N?si=f737511a81144ff1',
    cover: 'https://i.scdn.co/image/ab67616d00001e02ba147aed9978920d6b36cdf8',
    dedication: "Quiero ser tu persona en todas las formas bonitas que existen.",
    meaning: [
      "Una de las cosas que más me encanta de estar contigo, amor, es que no solo eres mi pareja, también eres mi mejor amiga. Por eso trato de encontrar el balance perfecto entre hacerte bullying y consentirte, jajajaja.",
      "Quiero ser quien te escuche cuando necesites hablar, quien te haga reír cuando tengas un mal día, quien celebre tus locuras y quien te abrace cuando el mundo parezca demasiado complicado. Quiero conocer cada versión de ti, acompañarte en tus sueños y seguir enamorándome de esa mujer que eres. No solamente quiero compartir momentos románticos contigo; quiero compartir la vida.",
    ],
  },
  {
    id: 'ya-borracho',
    number: '05',
    title: 'Ya borracho',
    artist: 'Herencia de Grandes',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/4NyUIohBa3CEMGcXURYSOh?si=9b2c32577dec4b6a',
    cover: 'https://i.scdn.co/image/ab67616d00001e02595c866ba8d19bd9dd531bdc',
    dedication: "Si supieras todas las cosas bonitas que pienso de ti...",
    meaning: [
      "Hay tantas cosas que quisiera decirte, tantos detalles tuyos que me encantan y tantas veces en las que quisiera detener el tiempo solamente para disfrutar un poquito más de estar contigo. A veces me cuesta encontrar las palabras para explicarte cuánto te quiero y termino diciendo cosas que no quiero. Pero créeme que, si pudieras escuchar todo lo que pasa por mi cabeza cuando pienso en ti, entenderías que eres mucho más importante para mí de lo que imaginas.",
      "Estoy seguro de que esta canción ya te la han dedicado antes, pero... no me importa. Quiero que, cuando vuelvas a escucharla, recuerdes cuánto te quiero y te extraño.",
    ],
    postscript: "— Hace un tiempo, cuando no estaba en mis cabales, pero ya sabes... los borrachos son más sinceros. Jajajaja.",
  },
  {
    id: 'la-distancia',
    number: '06',
    title: 'La Distancia',
    artist: 'Manuel Medrano',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/0LpEr3qpmDQ1gEabnsQlGC?si=41ffa12de20d4091',
    cover: 'https://i.scdn.co/image/ab67616d00001e021e5c2f4aa1c785cfa6def787',
    dedication: "Ni el tiempo ni la distancia pudieron borrar lo que significaste para mí.",
    meaning: [
      "Hubo momentos en los que no pude tenerte cerca, en los que tuve que aprender a vivir con tu ausencia y aceptar que nuestras vidas estaban siguiendo caminos diferentes. No voy a decir que fue fácil, porque no lo fue. Pero hoy quiero que sepas que, incluso en aquellos momentos, fuiste alguien que significó muchísimo para mí.",
      "Y aunque no puedo recuperar el tiempo que pasó, me hace feliz poder compartir contigo el que tenemos por delante. ¡Cuánto extrañaba esos besos, abrazos y caricias! Por eso creo que siempre quiero estar un poquito más cerca de ti.",
    ],
  },
  {
    id: 'cant-help-falling-in-love',
    number: '07',
    title: "Can't Help Falling in Love",
    artist: 'Elvis Presley',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/4hAUynwghvrqDXs1ejKNEq?si=f654c71b4f704ea9',
    cover: 'https://i.scdn.co/image/ab67616d00001e0253f941c094e3f95ff33034da',
    dedication: "Hay algo de ti que sigue enamorándome una y otra vez.",
    meaning: [
      "Me encanta descubrirte, conocerte un poquito más y encontrar nuevas razones para quererte. Me encanta que puedas sorprenderme con cosas tan sencillas y que, incluso después de todo lo vivido, sigas despertando en mí esa sensación tan bonita de estar enamorado.",
      "No quiero dejar de descubrirte ni acostumbrarme tanto a tenerte que olvide lo maravilloso que es compartir mi vida contigo.",
    ],
  },
  {
    id: 'te-amo-y-mas',
    number: '08',
    title: 'Te amo y más',
    artist: 'Gustavo Santaolalla, Paul Williams, Diego Luna',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/5I0aHj2JSQpoxSQnh3XcjO?si=80d9714e78c44606',
    cover: 'https://i.scdn.co/image/ab67616d00001e024d8699777ec1624bdda7365f',
    dedication: "Si pudiera elegir una y otra vez, me encantaría seguir eligiéndote.",
    meaning: [
      "Te amo por lo que eres, por lo que me haces sentir y por todas esas pequeñas cosas que te hacen única ante mis ojos. Te admiro, me encantas y me siento afortunado de poder compartir esta etapa de mi vida contigo.",
      "Quiero seguir creando recuerdos, vivir experiencias nuevas, conocer más lugares a tu lado, verte crecer y crecer contigo. Y aunque podría escribir muchas páginas intentando explicarte lo que siento, hay algo que siempre será más sencillo decirte: te amo, Paula, y quiero seguir demostrándotelo.",
    ],
  },
]

/** Canción especial: fuera de la secuencia principal. */
export const specialSong: Song = {
  id: 'sin-miedo-a-nada',
  number: '09',
  title: 'Sin miedo a nada',
  artist: 'Andreu Montesco',
  spotifyUrl: 'https://open.spotify.com/intl-es/track/4ZRVcRo4LnoQuv1szf4I4m?si=c09fa698924145de',
  cover: 'https://i.scdn.co/image/ab67616d00001e02f75d03e0bf9eab94a2f2fb0d',
  dedication: "Hay cosas que escribí cuando no sabía cómo seguir sin ti. Hoy quiero compartirte una de ellas.",
  meaning: [],
  quote: [
    "Hay momentos en los que pienso en todo lo que pasó y todavía me cuesta encontrar las palabras. Me hace demasiado daño verte, mantiene abierta una herida que no puedo soportar tener abierta. Créeme que he intentado con todo mi ánimo y fuerza, pero no puedo. Ha sido muy difícil. No puedo sostener esto con salud.",
    "Aunque amo tenerte a mi lado, estar cerca de ti, sé que solo está reteniendo una herida que quiere cerrarse. Siento abstinencia de tus labios, tus manos, tu cuerpo. No sabes cómo quisiera sentir un abrazo legítimo, de amor genuino, de tu parte.",
    "Extrañaba tanto sentir que éramos un equipo contra la vida, que luchábamos por un mismo propósito, avanzar y progresar, dejar a un lado las distracciones mundanas y soñar con recorrer el mundo o formar juntos la familia ideal. No hay pasado tan pesado que pueda con un futuro tan brillante.",
    "Por meses, lo que me hizo progresar fue pensar en la idea de que seguiríamos juntos los dos. Y muchas veces me pregunté si había tomado la salida rápida, si tal vez solo era cuestión de esperar y pelear juntos, creer que todo saldría bien y no decidir dejarte sola y abandonar lo que éramos.",
    "Me dolía pensar que quizás fui egoísta por no intentarlo, que tal vez no fui tan bueno como pensé. Sentía que aún había demasiado por hacer, que podíamos intentar mucho. No era lo que yo quería hacer, ni como esperaba sentirme.",
    "Y me dolía verte tan cómoda, tan feliz, tan tranquila, porque me hacía pensar que quizás no había amor genuino en ti. Aunque, en el fondo, sentía que no había sido así.",
    "No sabes cuánto daría por volver a estar contigo, pero diferente. No como alguien perfecto, sino como alguien que se esfuerza por vivir con Dios, que quiere sentir que lo amas profundamente, estar tranquilo porque nunca duda de que eres transparente, avanzar y estar juntos.",
  ],
  afterword: [
    "Hoy puedo mirar esas palabras desde otro lugar. No quiero borrar a la persona que escribió todo eso, ni negar lo que sintió. Esa también fue una parte de mí, de nuestra historia y de lo mucho que llegaste a significar.",
    "Quizás por eso esta canción siempre tendrá un lugar diferente entre todas las demás porque me acompaño cuando mas me senti solo.",
  ],
}

export const playlist = {
  url: 'https://open.spotify.com/playlist/2ifaztP9fAPXcaD1fLnQAA?si=fe880d66c0ab48f7',
}

/** Extrae el id de un enlace de Spotify y construye la URL del embed oficial. */
export function spotifyEmbedUrl(url: string, kind: 'track' | 'playlist' = 'track'): string | null {
  const match = url.match(new RegExp(`${kind}/([A-Za-z0-9]+)`))
  return match ? `https://open.spotify.com/embed/${kind}/${match[1]}?utm_source=generator` : null
}
