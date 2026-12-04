/**
 * Puentes con los reproductores oficiales de Spotify y YouTube, solo para
 * saber cuándo suenan (y así apagar la música ambiental). Los scripts se
 * cargan únicamente cuando Paula abre una canción o inicia el video.
 */

type SpotifyController = {
  addListener: (event: string, cb: (e: { data: { isPaused: boolean; isBuffering?: boolean; position?: number; duration?: number } }) => void) => void
  destroy: () => void
}
export type SpotifyIFrameAPI = {
  createController: (el: HTMLElement, options: { uri: string; width?: string | number; height?: string | number }, cb: (c: SpotifyController) => void) => void
}

let spotifyPromise: Promise<SpotifyIFrameAPI> | null = null

export function loadSpotifyApi(timeoutMs = 6000): Promise<SpotifyIFrameAPI> {
  if (!spotifyPromise) {
    spotifyPromise = new Promise<SpotifyIFrameAPI>((resolve, reject) => {
      const w = window as unknown as { onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void }
      w.onSpotifyIframeApiReady = (api) => resolve(api)
      const s = document.createElement('script')
      s.src = 'https://open.spotify.com/embed/iframe-api/v1'
      s.async = true
      s.onerror = () => reject(new Error('spotify api'))
      document.head.appendChild(s)
      window.setTimeout(() => reject(new Error('spotify api timeout')), timeoutMs)
    }).catch((err) => {
      spotifyPromise = null
      throw err
    })
  }
  return spotifyPromise
}

type YTPlayer = { destroy: () => void }
type YTNamespace = { Player: new (el: HTMLElement, opts: { events: { onStateChange?: (e: { data: number }) => void; onReady?: () => void } }) => YTPlayer }

let ytPromise: Promise<YTNamespace> | null = null

export function loadYouTubeApi(timeoutMs = 8000): Promise<YTNamespace> {
  if (!ytPromise) {
    ytPromise = new Promise<YTNamespace>((resolve, reject) => {
      const w = window as unknown as { YT?: YTNamespace & { loaded?: number }; onYouTubeIframeAPIReady?: () => void }
      if (w.YT?.Player) return resolve(w.YT)
      w.onYouTubeIframeAPIReady = () => (w.YT ? resolve(w.YT) : reject(new Error('yt')))
      const s = document.createElement('script')
      s.src = 'https://www.youtube.com/iframe_api'
      s.async = true
      s.onerror = () => reject(new Error('yt api'))
      document.head.appendChild(s)
      window.setTimeout(() => reject(new Error('yt api timeout')), timeoutMs)
    }).catch((err) => {
      ytPromise = null
      throw err
    })
  }
  return ytPromise
}
