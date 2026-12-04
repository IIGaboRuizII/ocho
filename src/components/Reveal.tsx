import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Props = {
  children: ReactNode
  as?: ElementType
  className?: string
  /** retraso en ms para escalonar apariciones */
  delay?: number
  /** tipo de aparición definido en CSS: fade | rise | photo | ink */
  effect?: 'fade' | 'rise' | 'photo' | 'ink'
}

/** Aparece al entrar en pantalla. Respeta prefers-reduced-motion vía CSS. */
export function Reveal({ children, as: Tag = 'div', className = '', delay = 0, effect = 'rise' }: Props) {
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${effect} ${inView ? 'is-in' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
