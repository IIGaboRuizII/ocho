/**
 * EFECTOS DE SONIDO SUTILES (Web Audio API, sin archivos ni servicios externos)
 * ------------------------------------------------------------------
 * - Nunca suenan al cargar: el audio solo se activa tras la primera
 *   interacción (toque, clic o tecla).
 * - Volumen bajo, un solo sonido a la vez.
 * - El usuario puede silenciarlos; la preferencia se recuerda.
 * - Si el sistema pide movimiento reducido, empiezan silenciados.
 */

export type Sfx = 'paper' | 'page' | 'polaroid' | 'click' | 'unfold' | 'letter'

const STORAGE_KEY = 'paula-sfx-muted'
const MASTER_VOLUME = 0.22
const MIN_GAP_MS = 220

let ctx: AudioContext | null = null
let master: GainNode | null = null
let noise: AudioBuffer | null = null
let unlocked = false
let lastPlay = 0
let busyUntil = 0

const prefersReduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
let muted = stored === null ? Boolean(prefersReduced) : stored === '1'

const listeners = new Set<(m: boolean) => void>()

export function isMuted() {
  return muted
}

export function setMuted(value: boolean) {
  muted = value
  try {
    localStorage.setItem(STORAGE_KEY, value ? '1' : '0')
  } catch {
    /* almacenamiento no disponible */
  }
  listeners.forEach((fn) => fn(value))
}

export function subscribe(fn: (m: boolean) => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

function unlock() {
  if (unlocked) return
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = MASTER_VOLUME
    master.connect(ctx.destination)
    noise = makeNoise(ctx)
    unlocked = true
  } catch {
    /* sin Web Audio: los efectos simplemente no suenan */
  }
}

if (typeof window !== 'undefined') {
  const opts = { capture: true, passive: true } as const
  const onFirst = () => {
    unlock()
    if (ctx?.state === 'suspended') void ctx.resume()
  }
  window.addEventListener('pointerdown', onFirst, opts)
  window.addEventListener('keydown', onFirst, { capture: true })
}

function makeNoise(c: AudioContext) {
  const len = Math.floor(c.sampleRate * 1.2)
  const buf = c.createBuffer(1, len, c.sampleRate)
  const data = buf.getChannelData(0)
  // ruido "marrón" suave: menos chillón que el blanco
  let last = 0
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1
    last = (last + 0.04 * white) / 1.04
    data[i] = last * 3.2 + white * 0.18
  }
  return buf
}

export function play(name: Sfx) {
  if (muted || !unlocked || !ctx || !master) return
  const now = performance.now()
  if (now - lastPlay < MIN_GAP_MS || now < busyUntil) return
  lastPlay = now
  if (ctx.state === 'suspended') void ctx.resume()
  const dur = voices[name](ctx, master, ctx.currentTime + 0.01)
  busyUntil = now + dur * 1000 * 0.6
}

/* ------------------------------------------------------------------ */
/* Voces                                                               */
/* ------------------------------------------------------------------ */

type Voice = (c: AudioContext, out: AudioNode, t: number) => number

/** Ráfaga de ruido filtrado (papel, hojas). */
function rustle(c: AudioContext, out: AudioNode, t: number, o: { dur: number; from: number; to: number; q?: number; gain: number; attack?: number }) {
  const src = c.createBufferSource()
  src.buffer = noise
  src.playbackRate.value = 0.9 + Math.random() * 0.2
  const bp = c.createBiquadFilter()
  bp.type = 'bandpass'
  bp.Q.value = o.q ?? 0.9
  bp.frequency.setValueAtTime(o.from, t)
  bp.frequency.exponentialRampToValueAtTime(o.to, t + o.dur)
  const hp = c.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 350
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(o.gain, t + (o.attack ?? 0.03))
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur)
  src.connect(bp).connect(hp).connect(g).connect(out)
  src.start(t, Math.random() * 0.5)
  src.stop(t + o.dur + 0.05)
}

/** Tono breve y suave (clics, destellos). */
function tone(c: AudioContext, out: AudioNode, t: number, o: { freq: number; to?: number; dur: number; gain: number; type?: OscillatorType }) {
  const osc = c.createOscillator()
  osc.type = o.type ?? 'sine'
  osc.frequency.setValueAtTime(o.freq, t)
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + o.dur)
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(o.gain, t + 0.006)
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur)
  osc.connect(g).connect(out)
  osc.start(t)
  osc.stop(t + o.dur + 0.02)
}

const voices: Record<Sfx, Voice> = {
  // Carta de portada que se abre
  paper: (c, out, t) => {
    rustle(c, out, t, { dur: 0.32, from: 2600, to: 1300, gain: 0.55 })
    rustle(c, out, t + 0.16, { dur: 0.38, from: 1800, to: 900, gain: 0.4 })
    return 0.55
  },
  // Cambio de capítulo: hoja que pasa
  page: (c, out, t) => {
    rustle(c, out, t, { dur: 0.34, from: 700, to: 3200, q: 0.7, gain: 0.45, attack: 0.08 })
    return 0.34
  },
  // Abrir una fotografía: clic de polaroid + papel
  polaroid: (c, out, t) => {
    tone(c, out, t, { freq: 2100, to: 1500, dur: 0.035, gain: 0.18, type: 'triangle' })
    rustle(c, out, t + 0.03, { dur: 0.2, from: 1400, to: 900, gain: 0.32 })
    return 0.25
  },
  // Seleccionar una tarjeta
  click: (c, out, t) => {
    tone(c, out, t, { freq: 1250, to: 900, dur: 0.06, gain: 0.16 })
    return 0.08
  },
  // Abrir un regalo: despliegue + destello muy suave
  unfold: (c, out, t) => {
    rustle(c, out, t, { dur: 0.45, from: 900, to: 2200, q: 0.8, gain: 0.4, attack: 0.1 })
    tone(c, out, t + 0.22, { freq: 1046.5, dur: 0.6, gain: 0.05 })
    tone(c, out, t + 0.3, { freq: 1568, dur: 0.55, gain: 0.035 })
    return 0.7
  },
  // Carta final: papel que se despliega despacio
  letter: (c, out, t) => {
    rustle(c, out, t, { dur: 0.5, from: 1600, to: 800, gain: 0.45, attack: 0.08 })
    rustle(c, out, t + 0.35, { dur: 0.55, from: 2200, to: 1000, gain: 0.35, attack: 0.06 })
    return 0.9
  },
}
