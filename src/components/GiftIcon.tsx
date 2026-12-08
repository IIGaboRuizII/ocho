import type { GiftIcon as IconName } from '../data/gifts'
import type { ReactElement } from 'react'

/** Ilustraciones de línea usadas como placeholder de cada regalo. */
const paths: Record<IconName, ReactElement> = {
  chest: (
    <>
      <path d="M10 26h44v24a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" />
      <path d="M10 26c0-8 6-14 14-14h16c8 0 14 6 14 14" />
      <path d="M10 32h44" />
      <rect x="28" y="28" width="8" height="10" rx="2" />
    </>
  ),
  necklace: (
    <>
      <path d="M14 10c0 16 8 26 18 30 10-4 18-14 18-30" />
      <path d="M32 40c-3-4-9-4-9 2 0 5 9 11 9 11s9-6 9-11c0-6-6-6-9-2z" />
    </>
  ),
  coupons: (
    <>
      <path d="M8 20h48v8a4 4 0 0 0 0 8v8H8v-8a4 4 0 0 0 0-8z" />
      <path d="M24 20v24" strokeDasharray="2 3" />
      <path d="M33 32h14M33 27h10M33 37h8" />
    </>
  ),
  book: (
    <>
      <path d="M32 16c-6-4-14-5-22-4v36c8-1 16 0 22 4 6-4 14-5 22-4V12c-8-1-16 0-22 4z" />
      <path d="M32 16v36" />
      <path d="M38 26c2-2 5-2 6 0 1 2-1 5-6 8-5-3-7-6-6-8 1-2 4-2 6 0z" />
    </>
  ),
  secret: (
    <>
      <rect x="12" y="24" width="40" height="28" rx="3" />
      <path d="M10 18h44v8H10z" />
      <path d="M32 18v34" />
      <circle cx="32" cy="38" r="5" />
      <path d="M32 36v4" />
    </>
  ),
  web: (
    <>
      <rect x="8" y="12" width="48" height="32" rx="3" />
      <path d="M24 52h16M32 44v8" />
      <path d="M32 24c-2-3-7-3-7 1 0 4 7 8 7 8s7-4 7-8c0-4-5-4-7-1z" />
    </>
  ),
  frame: (
    <>
      <rect x="10" y="8" width="44" height="48" rx="2" />
      <rect x="17" y="15" width="30" height="34" />
      <circle cx="26" cy="30" r="3.5" />
      <circle cx="38" cy="30" r="3.5" />
      <circle cx="32" cy="36" r="2.5" />
      <path d="M20 47c2-6 10-8 12-8s10 2 12 8" />
    </>
  ),
  chosen: (
    <>
      <rect x="12" y="28" width="40" height="26" rx="2" />
      <path d="M8 20h48v8H8zM32 20v34" />
      <path d="M32 20c-3-7-13-9-13-3 0 3 6 3 13 3zM32 20c3-7 13-9 13-3 0 3-6 3-13 3z" />
      <path d="M50 6l1.5 3.5L55 11l-3.5 1.5L50 16l-1.5-3.5L45 11l3.5-1.5z" />
    </>
  ),
  date: (
    <>
      <path d="M44 12a18 18 0 1 0 8 26 14 14 0 1 1-8-26z" />
      <path d="M18 44l2 6 2-6M14 48h12" />
      <path d="M46 46v8M42 50h8" />
    </>
  ),
}

export function GiftIcon({ name }: { name: IconName }) {
  return (
    <svg className="gift-icon" viewBox="0 0 64 64" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
