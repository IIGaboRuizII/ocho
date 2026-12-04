/**
 * MÚSICA AMBIENTAL
 * ------------------------------------------------------------------
 * - Nunca suena al cargar ni al abrir la carta de portada: empieza con un
 *   fundido muy lento al dejar la portada (después de una interacción).
 * - Fuente local: si existe  src/assets/audio/ambiente.mp3  (o .ogg, .m4a,
 *   .webm, .wav) se usa ese archivo en bucle. Para cambiar la música basta
 *   con reemplazar ese archivo y volver a publicar.
 *   Si no hay archivo, se genera aquí mismo una ambientación instrumental
 *   suave (acordes y notas de caja de música), sin servicios externos.
 * - Su botón solo controla la ambientación (no las canciones ni el video).
 *   La preferencia de silencio se recuerda durante la sesión.
 * - Cuando suena una canción o el video, la ambientación se apaga sola y
 *   vuelve al pausar o terminar, salvo que se haya silenciado a mano.
 */
import { priorityAudioActive, subscribePriority } from './audioFocus'

const files = import.meta.glob('../assets/audio/ambiente.{mp3,ogg,m4a,webm,wav}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>
const fileUrl: string | undefined = Object.values(files)[0]

const STORAGE_KEY = 'paula-ambient-muted'
/** Volumen final (bajo, para acompañar sin competir). */
const VOLUME = fileUrl ? 0.3 : 0.3

let userMuted = readMuted()
let allowed = false
let ctx: AudioContext | null = null
let master: GainNode | null = null
let engine: Engine | null = null
let pauseTimer = 0
let startedOnce = false
const listeners = new Set<(muted: boolean) => void>()

function readMuted() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export const isAmbientMuted = () => userMuted

export function setAmbientMuted(value: boolean) {
  userMuted = value
  try {
    sessionStorage.setItem(STORAGE_KEY, value ? '1' : '0')
  } catch {
    /* almacenamiento no disponible */
  }
  listeners.forEach((fn) => fn(value))
  // Activar la música a mano también cuenta como permiso para empezar.
  if (!value) allowed = true
  update()
}

export function subscribeAmbient(fn: (muted: boolean) => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

/** Se llama tras una interacción del usuario, fuera de la portada. */
export function enableAmbient() {
  if (allowed) return
  allowed = true
  update()
}

subscribePriority(() => update())

function update() {
  const want = allowed && !userMuted && !priorityAudioActive()
  if (want) {
    if (!ensureContext() || !ctx || !master || !engine) return
    window.clearTimeout(pauseTimer)
    if (ctx.state === 'suspended') void ctx.resume()
    engine.play()
    // Primer arranque: espera breve y fundido muy lento.
    const delay = startedOnce ? 0 : 1.2
    const fade = startedOnce ? 3 : 8
    startedOnce = true
    ramp(VOLUME, fade, delay)
  } else if (ctx && master && engine) {
    // Ante una canción o el video, la ambientación se retira rápido.
    const fade = priorityAudioActive() ? 0.5 : 1.4
    ramp(0, fade)
    window.clearTimeout(pauseTimer)
    pauseTimer = window.setTimeout(() => engine?.pause(), fade * 1000 + 100)
  }
}

function ramp(target: number, seconds: number, delay = 0) {
  if (!ctx || !master) return
  const g = master.gain
  const t = ctx.currentTime
  g.cancelScheduledValues(t)
  g.setValueAtTime(g.value, t)
  if (delay) g.setValueAtTime(g.value, t + delay)
  g.linearRampToValueAtTime(target, t + delay + seconds)
}

function ensureContext() {
  if (ctx) return true
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    engine = fileUrl ? fileEngine(ctx, master, fileUrl) : synthEngine(ctx, master)
    return true
  } catch {
    ctx = null
    return false
  }
}

/* ------------------------------------------------------------------ */
/* Motores                                                             */
/* ------------------------------------------------------------------ */
type Engine = { play: () => void; pause: () => void }

/** Archivo local en bucle, con el volumen controlado por Web Audio. */
function fileEngine(c: AudioContext, out: AudioNode, url: string): Engine {
  const el = new Audio(url)
  el.loop = true
  el.preload = 'auto'
  c.createMediaElementSource(el).connect(out)
  return {
    play: () => void el.play().catch(() => {}),
    pause: () => el.pause(),
  }
}

const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12)

/**
 * Ambientación generada: acordes muy suaves (Re mayor) que cambian cada
 * 9 segundos, con alguna nota aislada de caja de música y reverberación.
 */
function synthEngine(c: AudioContext, out: AudioNode): Engine {
  const CHORDS = [
    [50, 57, 61, 64, 66], // Dmaj9
    [47, 54, 61, 62, 66], // Bm(add9)
    [43, 50, 54, 57, 59], // Gmaj7(9)
    [45, 52, 57, 59, 62], // Asus
  ]
  const BELLS = [74, 76, 78, 81, 83, 86]
  const LEN = 9

  const bus = c.createGain()
  const dry = c.createGain()
  dry.gain.value = 0.55
  const wet = c.createGain()
  wet.gain.value = 0.6
  const verb = c.createConvolver()
  verb.buffer = impulse(c, 4.5)
  bus.connect(dry).connect(out)
  bus.connect(verb).connect(wet).connect(out)

  const lp = c.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 1100
  lp.Q.value = 0.4
  lp.connect(bus)
  // Movimiento muy lento del filtro para que respire
  const lfo = c.createOscillator()
  lfo.frequency.value = 0.04
  const lfoGain = c.createGain()
  lfoGain.gain.value = 280
  lfo.connect(lfoGain).connect(lp.frequency)
  lfo.start()

  let timer = 0
  let next = 0
  let ci = 0

  const pad = (t: number, notes: number[]) => {
    notes.forEach((n, i) => {
      const g = c.createGain()
      const peak = i === 0 ? 0.06 : 0.042
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(peak, t + 3.5)
      g.gain.setValueAtTime(peak, t + LEN - 0.5)
      g.gain.linearRampToValueAtTime(0, t + LEN + 3.5)
      g.connect(lp)
      for (const [type, detune] of [
        ['sine', -6],
        ['triangle', 5],
      ] as const) {
        const o = c.createOscillator()
        o.type = type
        o.frequency.value = midi(n)
        o.detune.value = detune
        o.connect(g)
        o.start(t)
        o.stop(t + LEN + 3.6)
      }
    })
  }

  const bell = (t: number, n: number) => {
    const g = c.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2)
    g.connect(bus)
    const o = c.createOscillator()
    o.type = 'sine'
    o.frequency.value = midi(n)
    o.connect(g)
    o.start(t)
    o.stop(t + 3.3)
  }

  const schedule = () => {
    while (next < c.currentTime + 2) {
      pad(next, CHORDS[ci % CHORDS.length])
      const count = 1 + Math.floor(Math.random() * 3)
      for (let k = 0; k < count; k++) {
        bell(next + 1.5 + Math.random() * (LEN - 2.5), BELLS[Math.floor(Math.random() * BELLS.length)])
      }
      next += LEN
      ci += 1
    }
  }

  return {
    play: () => {
      if (timer) return
      next = Math.max(next, c.currentTime + 0.05)
      schedule()
      timer = window.setInterval(schedule, 1000)
    },
    pause: () => {
      window.clearInterval(timer)
      timer = 0
    },
  }
}

function impulse(c: AudioContext, seconds: number) {
  const len = Math.floor(c.sampleRate * seconds)
  const buf = c.createBuffer(2, len, c.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch)
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3)
  }
  return buf
}
