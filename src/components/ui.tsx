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

// Logos de Simple Icons (CC0) guardados en public/logos/. La clave es la palabra que aparece en el texto.
const LOGOS: Record<string, string> = {
  laravel: 'laravel',
  php: 'php',
  mysql: 'mysql',
  postgresql: 'postgresql',
  react: 'react',
  tailwind: 'tailwindcss',
  docker: 'docker',
  nestjs: 'nestjs',
  typescript: 'typescript',
  nginx: 'nginx',
  digitalocean: 'digitalocean',
  git: 'git',
  linux: 'linux',
  vite: 'vite',
  kotlin: 'kotlin',
  android: 'android',
}

/** Logos de las tecnologías que se mencionan en `text` (p. ej. "Laravel / PHP" → Laravel y PHP). */
export function TechLogos({ text, size = 16 }: { text: string; size?: number }) {
  const words = text.toLowerCase().split(/[^a-z]+/)
  const found = words.filter((w) => LOGOS[w]).map((w) => LOGOS[w])
  if (!found.length) return null
  return (
    <span className="tech-logos" aria-hidden="true">
      {found.map((l) => (
        <img key={l} src={`/logos/${l}.svg`} width={size} height={size} alt="" />
      ))}
    </span>
  )
}

export function Tag({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <span className={`tag tag--${tone}`}>
      {typeof children === 'string' && <TechLogos text={children} size={14} />}
      {children}
    </span>
  )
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
