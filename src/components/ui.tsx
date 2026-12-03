import type { ReactNode } from 'react'

export function Icon({ name, size, className }: { name: string; size: number; className?: string }) {
  return <img src={`/icons/${name}.svg`} width={size} height={size} alt="" aria-hidden="true" className={className} />
}

export function SectionIndex({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <p className={`section-index section-index--${tone}`}>
      <span className="section-index__mark" aria-hidden="true" />
      {children}
    </p>
  )
}

export function Tag({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return <span className={`tag tag--${tone}`}>{children}</span>
}

export function BrowserBar({ address }: { address: string }) {
  return (
    <div className="browser-bar" aria-hidden="true">
      <span className="browser-bar__dot" style={{ background: '#b8c8dc' }} />
      <span className="browser-bar__dot" style={{ background: '#cbd6e6' }} />
      <span className="browser-bar__dot" style={{ background: '#dce5f0' }} />
      <span className="browser-bar__address">{address}</span>
    </div>
  )
}
