import { useEffect, useRef, useState } from 'react'
import { setPriorityAudio } from '../lib/audioFocus'
import { loadSpotifyApi } from '../lib/players'
import { ChapterHeader } from '../components/ChapterHeader'
import { CloseButton, Overlay } from '../components/Overlay'
import { Reveal } from '../components/Reveal'
import { chapterById, songsIntro } from '../data/site'
import { Heart } from '../components/Ornaments'
import { playlist, songs, specialSong, spotifyEmbedUrl, type Song } from '../data/songs'

/** CAPÍTULO 03 — Ocho canciones + una canción aparte. */
export function Songs() {
  const meta = chapterById('canciones')
  const [open, setOpen] = useState<Song | null>(null)

  return (
    <section className="ch ch-songs" aria-label={meta.title}>
      <div className="songs-wrap">
        <ChapterHeader number={meta.number} title={songsIntro.title} kicker={songsIntro.kicker}>
          <p>{songsIntro.text}</p>
        </ChapterHeader>

        <ol className="songs">
          {songs.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 70} effect="rise">
              <button type="button" className="song" onClick={() => setOpen(s)} aria-label={`${s.number}. ${s.title}, de ${s.artist}. Abrir dedicatoria y reproductor`}>
                <span className="song__sleeve">
                  <span className="song__vinyl" aria-hidden="true" />
                  <Cover song={s} />
                </span>
                <span className="song__num">{s.number}</span>
                <span className="song__title">{s.title}</span>
                <span className="song__artist">{s.artist}</span>
              </button>
            </Reveal>
          ))}
        </ol>

        <Reveal className="special" effect="ink">
          <p className="hand special__kicker">{songsIntro.specialKicker}</p>
          <button type="button" className="special__card" onClick={() => setOpen(specialSong)} aria-label={`Canción especial: ${specialSong.title}, de ${specialSong.artist}. Abrir dedicatoria`}>
            <span className="special__cover">
              <Cover song={specialSong} />
            </span>
            <span className="special__text">
              <span className="special__heart" aria-hidden="true">❤</span>
              <span className="special__title">{specialSong.title}</span>
              <span className="special__artist">{specialSong.artist}</span>
              <span className="special__cta">Leer dedicatoria</span>
            </span>
          </button>
        </Reveal>

        <a className="btn btn--ghost playlist-link" href={playlist.url} target="_blank" rel="noreferrer">
          <SpotifyMark />
          {songsIntro.playlistLabel}
        </a>
      </div>

      <SongSheet song={open} onClose={() => setOpen(null)} />
    </section>
  )
}

function Cover({ song }: { song: Song }) {
  return song.cover ? (
    <img className="song__cover" src={song.cover} alt={`Carátula de ${song.title}`} loading="lazy" decoding="async" width={300} height={300} />
  ) : (
    <span className="song__cover song__cover--ph" aria-hidden="true">
      ♪
    </span>
  )
}

function SongSheet({ song, onClose }: { song: Song | null; onClose: () => void }) {
  const last = useRef<Song | null>(null)
  if (song) last.current = song
  const s = last.current
  if (!s) return null
  const special = s.id === specialSong.id
  const embed = spotifyEmbedUrl(s.spotifyUrl)

  return (
    <Overlay open={song !== null} onClose={onClose} label={s.title} variant={`sheet ${special ? 'sheet--special' : ''}`}>
      <article className={`song-detail ${special ? 'song-detail--special' : ''}`}>
        <CloseButton onClick={onClose} />
        <div className="song-detail__head">
          <span className="song-detail__cover">
            <Cover song={s} />
          </span>
          <div>
            <p className="song-detail__num">{special ? 'Canción especial' : `Canción ${s.number}`}</p>
            <h3 className="song-detail__title">{s.title}</h3>
            <p className="song-detail__artist">{s.artist}</p>
          </div>
        </div>

        <Heart filled className="song-detail__heart" />
        <p className="hand song-detail__dedication">{s.dedication}</p>
        <div className="song-detail__text">
          {s.meaning.map((p, i) => (
            <p key={i} className="song-detail__meaning">
              {p}
            </p>
          ))}
          {s.postscript && <p className="song-detail__postscript">{s.postscript}</p>}
          {s.quote && (
            <blockquote className="song-detail__quote">
              {s.quote.map((p, i) => (
                <p key={i}>
                  {i === 0 && '“'}
                  {p}
                  {i === s.quote!.length - 1 && '”'}
                </p>
              ))}
            </blockquote>
          )}
          {s.afterword?.map((p, i) => (
            <p key={i} className="song-detail__meaning">
              {p}
            </p>
          ))}
        </div>

        {/* Reproductor oficial de Spotify: no se reproduce solo; se carga solo al abrir. */}
        {embed && <SpotifyPlayer key={s.id} url={s.spotifyUrl} embed={embed} title={s.title} />}
        <a className="song-detail__link" href={s.spotifyUrl} target="_blank" rel="noreferrer">
          <SpotifyMark /> Abrir en Spotify
        </a>
      </article>
    </Overlay>
  )
}

/**
 * Reproductor de Spotify. Usa la API oficial del iframe para saber si
 * suena: mientras suena, la música ambiental y los efectos se apagan.
 * Solo hay un reproductor montado a la vez (el de la canción abierta),
 * así que nunca se superponen dos canciones.
 */
function SpotifyPlayer({ url, embed, title }: { url: string; embed: string; title: string }) {
  const host = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const id = url.match(/track\/([A-Za-z0-9]+)/)?.[1]
    let destroyed = false
    let controller: { destroy: () => void } | null = null
    if (!id || !host.current) {
      setFallback(true)
      return
    }
    const mount = document.createElement('div')
    host.current.appendChild(mount)
    loadSpotifyApi()
      .then((api) => {
        if (destroyed) return
        api.createController(mount, { uri: `spotify:track:${id}`, width: '100%', height: 152 }, (c) => {
          controller = c
          if (destroyed) return c.destroy()
          c.addListener('playback_update', (e) => setPriorityAudio('spotify', !e.data.isPaused))
        })
      })
      .catch(() => {
        if (!destroyed) setFallback(true)
      })
    return () => {
      destroyed = true
      controller?.destroy()
      mount.remove()
      setPriorityAudio('spotify', false)
    }
  }, [url])

  // Sin la API (bloqueada o sin conexión): reproductor normal y, por
  // seguridad, la ambientación queda apagada mientras esta canción está abierta.
  useEffect(() => {
    if (!fallback) return
    setPriorityAudio('spotify', true)
    return () => setPriorityAudio('spotify', false)
  }, [fallback])

  return (
    <div className="song-detail__player" data-swipe-ignore ref={host}>
      {fallback && (
        <iframe
          title={`Reproductor de Spotify: ${title}`}
          src={embed}
          width="100%"
          height="152"
          loading="lazy"
          allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        />
      )}
    </div>
  )
}

function SpotifyMark() {
  return (
    <svg className="spotify-mark" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M7 9.5c3.5-1 7.5-.7 10.5 1M7.6 12.6c2.9-.8 6-.5 8.5.9M8.2 15.5c2.3-.6 4.6-.4 6.6.7" />
    </svg>
  )
}
