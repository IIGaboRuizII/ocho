/**
 * Utilidades de fecha con zona horaria explícita (sin dependencias).
 */

function partsInZone(date: Date, timeZone: string) {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  const p: Record<string, string> = {}
  for (const part of dtf.formatToParts(date)) p[part.type] = part.value
  return {
    year: Number(p.year),
    month: Number(p.month),
    day: Number(p.day),
    hour: Number(p.hour) % 24,
    minute: Number(p.minute),
    second: Number(p.second),
  }
}

/** Diferencia (ms) entre la hora local de la zona y UTC en un instante dado. */
function zoneOffsetMs(instant: number, timeZone: string): number {
  const p = partsInZone(new Date(instant), timeZone)
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second)
  return asUtc - Math.floor(instant / 1000) * 1000
}

/**
 * Convierte una "hora de pared" (fecha + hora) en una zona horaria IANA
 * a milisegundos UTC. Ej.: ('2027-06-14', '19:00', 'America/Bogota')
 * → 2027-06-15T00:00:00Z. Funciona también con zonas con horario de verano.
 */
export function zonedDateTimeToUtcMs(date: string, time: string, timeZone: string): number {
  const [y, m, d] = date.split('-').map(Number)
  const [hh, mm = 0, ss = 0] = time.split(':').map(Number)
  const wallAsUtc = Date.UTC(y, m - 1, d, hh, mm, ss)
  const firstOffset = zoneOffsetMs(wallAsUtc, timeZone)
  let result = wallAsUtc - firstOffset
  const secondOffset = zoneOffsetMs(result, timeZone)
  if (secondOffset !== firstOffset) result = wallAsUtc - secondOffset
  return result
}

/** Fecha de hoy en la zona dada, formato 'AAAA-MM-DD'. */
export function todayInZone(timeZone: string, now: Date = new Date()): string {
  const p = partsInZone(now, timeZone)
  return `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`
}
