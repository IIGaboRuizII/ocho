import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react'

/**
 * Bloqueo de navegación principal.
 * Mientras una interacción interna está abierta (lightbox, tarjeta,
 * reproductor...) los gestos y las flechas del teclado no cambian de capítulo.
 */
type NavLock = { lock: () => () => void; isLocked: () => boolean }

const NavLockContext = createContext<NavLock>({ lock: () => () => {}, isLocked: () => false })

export function NavLockProvider({ children }: { children: ReactNode }) {
  const count = useRef(0)
  const lock = useCallback(() => {
    count.current += 1
    let released = false
    return () => {
      if (released) return
      released = true
      count.current = Math.max(0, count.current - 1)
    }
  }, [])
  const isLocked = useCallback(() => count.current > 0, [])
  const value = useMemo(() => ({ lock, isLocked }), [lock, isLocked])
  return <NavLockContext.Provider value={value}>{children}</NavLockContext.Provider>
}

export function useNavLock() {
  return useContext(NavLockContext)
}

/** Bloquea la navegación principal mientras `active` sea true. */
export function useLockWhile(active: boolean) {
  const { lock } = useNavLock()
  useEffect(() => {
    if (!active) return
    return lock()
  }, [active, lock])
}
