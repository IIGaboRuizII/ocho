/**
 * CAPÍTULO 06 — VIDEO EMOCIONAL
 * ------------------------------------------------------------------
 * Dos opciones:
 *  a) YouTube: pega el enlace en `youtubeUrl` (sirve shorts, watch o youtu.be).
 *  b) Archivo propio: coloca el MP4 en public/video/ y escribe su ruta en
 *     `localFile` (p. ej. '/video/mensaje.mp4'). Si `localFile` tiene valor,
 *     tiene prioridad sobre YouTube.
 *
 * Subtítulos: para un archivo propio, coloca un .vtt en public/video/ y
 * escribe su ruta en `subtitles`. En YouTube se activan con el botón CC.
 */

export const video = {
  // TODO: REEMPLAZAR ENLACE DEL VIDEO (enlace provisional)
  youtubeUrl: 'https://youtube.com/shorts/TeBrSmycSMM?feature=share',
  localFile: '' as string,
  subtitles: '' as string,
  posterImage: '' as string, // opcional: ruta en src/assets, p. ej. 'video/portada.webp'
  aspect: '9 / 16',
  subtitlesNote: 'Subtítulos disponibles en el reproductor (CC).',
}

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:shorts\/|youtu\.be\/|[?&]v=|embed\/)([A-Za-z0-9_-]{11})/)
  return m ? m[1] : null
}
