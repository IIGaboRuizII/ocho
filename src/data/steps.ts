import { chapters } from './site'
import { interludes, type InterludeId } from './interludes'

/**
 * Recorrido completo de la presentación: los 8 capítulos y, entre ellos,
 * los interludios. La barra de progreso solo muestra capítulos; un
 * interludio conserva el progreso del capítulo al que acompaña.
 */
export type Step =
  | { kind: 'chapter'; chapter: number; hash: string; number: string; title: string }
  | { kind: 'interlude'; chapter: number; hash: string; number: string; title: string; interlude: InterludeId }

export const steps: Step[] = chapters.flatMap((c, ci) => {
  const own = (Object.keys(interludes) as InterludeId[]).filter((id) => interludes[id].after === c.id)
  return [
    { kind: 'chapter' as const, chapter: ci, hash: c.id, number: c.number, title: c.title },
    ...own.map((id, k) => {
      const number = `${ci + 1}.${k + 1}`
      return { kind: 'interlude' as const, chapter: ci, hash: `interludio-${ci + 1}-${k + 1}`, number, title: `Interludio ${number}`, interlude: id }
    }),
  ]
})

export const stepOfChapter = (chapter: number) => steps.findIndex((s) => s.kind === 'chapter' && s.chapter === chapter)
