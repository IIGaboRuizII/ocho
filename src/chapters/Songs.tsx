import { useRef, useState } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'
import { CloseButton, Overlay } from '../components/Overlay'
import { Reveal } from '../components/Reveal'
import { chapterById, songsIntro } from '../data/site'
import { play } from '../lib/sfx'
import { Heart } from '../components/Ornaments'
import { Interlude } from '../components/Interlude'
import type { ChapterProps } from './types'
import { playlist, songs, specialSong, spotifyEmbedUrl, type Song } from '../data/songs'

/** CAPÍTULO 03 — Ocho canciones + una canción aparte. */
export function Songs({ onNext }: ChapterProps) {
  const meta = chapterById('canciones')
  const [open, setOpenState] = useState<Song | null>(null)
  const setOpen = (s: Song | null) => {
    if (s) play('click')
    setOpenState(s)
  }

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

      {/* Interludio III: pausa antes de los regalos */}
      <Interlude id="canciones" next={{ label: chapterById('regalos').title, onClick: onNext }} />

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
        <p className="song-detail__meaning">{s.meaning}</p>

        {/* Reproductor oficial de Spotify: no se reproduce solo; se carga solo al abrir. */}
        {embed && (
          <div className="song-detail__player" data-swipe-ignore>
            <iframe
              title={`Reproductor de Spotify: ${s.title}`}
              src={embed}
              width="100%"
              height="152"
              loading="lazy"
              allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
          </div>
        )}
        <a className="song-detail__link" href={s.spotifyUrl} target="_blank" rel="noreferrer">
          <SpotifyMark /> Abrir en Spotify
        </a>
      </article>
    </Overlay>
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
