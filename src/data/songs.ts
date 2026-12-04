/**
 * CAPÍTULO 04 — OCHO CANCIONES
 * ------------------------------------------------------------------
 * Enlaces reales de Spotify. Artistas y carátulas tomados de Spotify.
 * Dedicatorias y significados son provisionales.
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
  dedication: string
  meaning: string
}

// TODO: REEMPLAZAR CON TEXTO DEFINITIVO (dedicatorias y significados)
const DEDICATION = 'Dedicatoria provisional. Aquí irán unas palabras para ti sobre esta canción.'
const MEANING = 'Texto provisional sobre lo que representa esta canción.'

export const songs: Song[] = [
  {
    id: 'todo-cambio',
    number: '01',
    title: 'Todo Cambió',
    artist: 'Camila',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/4OyzSXRSadNQt5EMwASdap?si=6117eca43fdf40c7',
    cover: 'https://i.scdn.co/image/ab67616d00001e027e0721f90f91d37de250788f',
    dedication: DEDICATION,
    meaning: MEANING,
  },
  {
    id: 'feliz-me-siento',
    number: '02',
    title: 'Feliz Me Siento',
    artist: 'Gunda Merced y Su Salsa Fever',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/0AR56gESaWxo357s1VXXN6?si=281c8ab1f840467c',
    cover: 'https://i.scdn.co/image/ab67616d00001e02d7017a0a2ffe0b537d5074e6',
    dedication: DEDICATION,
    meaning: MEANING,
  },
  {
    id: 'secreto-de-amor',
    number: '03',
    title: 'Secreto de Amor',
    artist: 'El Mariana',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/7gaV5k2kXpC2ATHQI8eFJJ?si=374c771e4df848b7',
    cover: 'https://i.scdn.co/image/ab67616d00001e021b4041f170a67ffa74cb8846',
    dedication: DEDICATION,
    meaning: MEANING,
  },
  {
    id: 'como-amigo-como-amante',
    number: '04',
    title: 'Como amigo, Como amante',
    artist: 'Rafu Warner',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/47dHahTMKID6gjd5k7lB8N?si=f737511a81144ff1',
    cover: 'https://i.scdn.co/image/ab67616d00001e02ba147aed9978920d6b36cdf8',
    dedication: DEDICATION,
    meaning: MEANING,
  },
  {
    id: 'ya-borracho',
    number: '05',
    title: 'Ya borracho',
    artist: 'Herencia de Grandes',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/4NyUIohBa3CEMGcXURYSOh?si=9b2c32577dec4b6a',
    cover: 'https://i.scdn.co/image/ab67616d00001e02595c866ba8d19bd9dd531bdc',
    dedication: DEDICATION,
    meaning: MEANING,
  },
  {
    id: 'la-distancia',
    number: '06',
    title: 'La Distancia',
    artist: 'Manuel Medrano',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/0LpEr3qpmDQ1gEabnsQlGC?si=41ffa12de20d4091',
    cover: 'https://i.scdn.co/image/ab67616d00001e021e5c2f4aa1c785cfa6def787',
    dedication: DEDICATION,
    meaning: MEANING,
  },
  {
    id: 'cant-help-falling-in-love',
    number: '07',
    title: "Can't Help Falling in Love",
    artist: 'Elvis Presley',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/4hAUynwghvrqDXs1ejKNEq?si=f654c71b4f704ea9',
    cover: 'https://i.scdn.co/image/ab67616d00001e0253f941c094e3f95ff33034da',
    dedication: DEDICATION,
    meaning: MEANING,
  },
  {
    id: 'te-amo-y-mas',
    number: '08',
    title: 'Te amo y más',
    artist: 'Gustavo Santaolalla, Paul Williams, Diego Luna',
    spotifyUrl: 'https://open.spotify.com/intl-es/track/5I0aHj2JSQpoxSQnh3XcjO?si=80d9714e78c44606',
    cover: 'https://i.scdn.co/image/ab67616d00001e024d8699777ec1624bdda7365f',
    dedication: DEDICATION,
    meaning: MEANING,
  },
]

/** Canción especial: fuera de la secuencia principal. */
export const specialSong: Song = {
  id: 'sin-miedo-a-nada',
  number: '❤',
  title: 'Sin miedo a nada',
  artist: 'Andreu Montesco',
  spotifyUrl: 'https://open.spotify.com/intl-es/track/4ZRVcRo4LnoQuv1szf4I4m?si=c09fa698924145de',
  cover: 'https://i.scdn.co/image/ab67616d00001e02f75d03e0bf9eab94a2f2fb0d',
  // TODO: REEMPLAZAR CON TEXTO DEFINITIVO
  dedication: 'Dedicatoria provisional para la canción especial. Aquí irá un mensaje aparte, solo para ti.',
  meaning: 'Texto provisional sobre por qué esta canción tiene un lugar propio.',
}

export const playlist = {
  url: 'https://open.spotify.com/playlist/2ifaztP9fAPXcaD1fLnQAA?si=fe880d66c0ab48f7',
}

/** Extrae el id de un enlace de Spotify y construye la URL del embed oficial. */
export function spotifyEmbedUrl(url: string, kind: 'track' | 'playlist' = 'track'): string | null {
  const match = url.match(new RegExp(`${kind}/([A-Za-z0-9]+)`))
  return match ? `https://open.spotify.com/embed/${kind}/${match[1]}?utm_source=generator` : null
}
