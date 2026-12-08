/**
 * CAPÍTULO 06 — CARTA FINAL «Para mi pequeña Paula»
 * ------------------------------------------------------------------
 * El texto vive en  src/data/carta.txt , copiado EXACTAMENTE como lo
 * entregó Gabo (8 de diciembre de 2026). No corregir nada: ni
 * ortografía, ni puntuación, ni palabras, ni el orden de los párrafos.
 *
 * Aquí solo se interpreta su formato:
 *  - "# …"   → título de la carta
 *  - "**…**" → frase destacada (sin mostrar los asteriscos)
 *  - primer párrafo → saludo
 *  - los dos últimos → despedida y firma
 */
import raw from './carta.txt?raw'

const blocks = raw
  .replace(/\r\n/g, '\n')
  .split(/\n\s*\n/)
  .map((b) => b.trim())
  .filter(Boolean)

const strip = (s: string) => s.replace(/^\*\*(.*)\*\*$/s, '$1')
const isBold = (s: string) => /^\*\*.*\*\*$/s.test(s)

const title = blocks[0].startsWith('# ') ? blocks.shift()!.slice(2) : ''
const greeting = blocks.shift()!
const signature = strip(blocks.pop()!)
const closing = blocks.pop()!

export type LetterParagraph = { text: string; emphasis?: boolean }

export const letter = {
  title,
  greeting,
  paragraphs: blocks.map<LetterParagraph>((b) => (isBold(b) ? { text: strip(b), emphasis: true } : { text: b })),
  closing,
  signature,
}
