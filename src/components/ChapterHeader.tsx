import type { ReactNode } from 'react'
import { Flourish } from './Ornaments'

type Props = {
  number: string
  title: string
  kicker?: string
  children?: ReactNode
  align?: 'left' | 'center'
}

/** Encabezado editorial reutilizable de cada capítulo. */
export function ChapterHeader({ number, title, kicker, children, align = 'left' }: Props) {
  return (
    <header className={`ch-header ch-header--${align}`}>
      <p className="eyebrow">
        <span className="eyebrow__num">{number}</span>
        <span className="eyebrow__rule" aria-hidden="true" />
        Capítulo
      </p>
      <h2 className="ch-title" tabIndex={-1} data-chapter-title>
        {title}
      </h2>
      <Flourish />
      {kicker && <p className="hand ch-kicker">{kicker}</p>}
      {children && <div className="ch-lead">{children}</div>}
    </header>
  )
}
