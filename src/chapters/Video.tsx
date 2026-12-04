import { useEffect, useRef, useState } from 'react'
import { setPriorityAudio } from '../lib/audioFocus'
import { loadYouTubeApi } from '../lib/players'
import { chapterById, videoIntro } from '../data/site'
import { video, youtubeId } from '../data/media'
import { asset } from '../lib/assets'
import { Sprig } from '../components/Ornaments'

/** CAPÍTULO 05 — Video vertical narrado. Nunca inicia solo. */
/**
 * Video de YouTube. Mientras se reproduce, la música ambiental se apaga;
 * vuelve al pausarlo o al terminar (si no se silenció a mano).
 */
function YouTubeFrame({ id }: { id: string }) {
  const ref = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    // Se pidió reproducir: la ambientación se retira de inmediato.
    setPriorityAudio('video', true)
    let player: { destroy: () => void } | null = null
    let done = false
    loadYouTubeApi()
      .then((YT) => {
        if (done || !ref.current) return
        player = new YT.Player(ref.current, {
          // 1 = reproduciendo, 3 = cargando; el resto (pausa, fin, sin empezar) libera el audio
          events: { onStateChange: (e) => setPriorityAudio('video', e.data === 1 || e.data === 3) },
        })
      })
      .catch(() => {
        /* sin API: la ambientación sigue apagada mientras el video esté abierto */
      })
    return () => {
      done = true
      player?.destroy()
      setPriorityAudio('video', false)
    }
  }, [id])
  const origin = encodeURIComponent(window.location.origin)
  return (
    <iframe
      ref={ref}
      className="video-el"
      title="Video para Paula"
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1&cc_lang_pref=es&enablejsapi=1&origin=${origin}`}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  )
}

export function Video() {
  const meta = chapterById('video')
  const [playing, setPlaying] = useState(false)
  const id = youtubeId(video.youtubeUrl)
  const poster = asset(video.posterImage)
  const useLocal = Boolean(video.localFile)

  return (
    <section className="ch ch-video" aria-label={meta.title}>
      <div className="cinema-bars" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="video-wrap">
        <div className="video-text">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__num">{meta.number}</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            Capítulo
          </p>
          <h2 className="video-title" tabIndex={-1} data-chapter-title>
            {videoIntro.title}
          </h2>
          <p className="video-lead">{videoIntro.text}</p>
        </div>

        <div className="video-frame" style={{ aspectRatio: video.aspect }} data-swipe-ignore>
          {playing ? (
            useLocal ? (
              <video
                className="video-el"
                src={video.localFile}
                controls
                playsInline
                autoPlay
                preload="metadata"
                onPlay={() => setPriorityAudio('video', true)}
                onPause={() => setPriorityAudio('video', false)}
                onEnded={() => setPriorityAudio('video', false)}
                ref={(el) => {
                  if (!el) setPriorityAudio('video', false)
                }}
              >
                {video.subtitles && <track kind="subtitles" src={video.subtitles} srcLang="es" label="Español" default />}
              </video>
            ) : id ? (
              <YouTubeFrame id={id} />
            ) : (
              <p className="video-error">No se encontró el video. Revisa el enlace en src/data/media.ts.</p>
            )
          ) : (
            <button type="button" className="video-poster" onClick={() => setPlaying(true)} aria-label={videoIntro.playLabel}>
              {poster && <img src={poster} alt="" className="video-poster__img" />}
              <span className="video-poster__frame" aria-hidden="true" />
              <span className="video-poster__play" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </span>
              <span className="video-poster__label">{videoIntro.playLabel}</span>
              <span className="hand video-poster__hand">para ti</span>
              <Sprig className="video-poster__sprig" />
            </button>
          )}
        </div>
        {/* Espacio reservado para subtítulos */}
        <p className="video-subs">{video.subtitlesNote}</p>
      </div>
    </section>
  )
}
