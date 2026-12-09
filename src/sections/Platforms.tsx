import { useState } from 'react'
import { BrowserBar, Icon, SectionIndex, Tag } from '../components/ui'
import { mobileDemos, webPanels } from '../data/portfolio'

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function MobileDemos() {
  const [active, setActive] = useState(0)
  const demo = mobileDemos[active]
  return (
    <div className="demos">
      <div className="demos__tabs" role="tablist" aria-label="Apps móviles">
        {mobileDemos.map((d, i) => (
          <button
            key={d.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`demos__tab${i === active ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div className="demos__player">
        <video
          key={demo.src}
          className="demos__video"
          src={demo.src}
          poster={demo.poster}
          aria-label={demo.label}
          muted
          loop
          playsInline
          preload="metadata"
          autoPlay={!prefersReducedMotion}
          controls={prefersReducedMotion}
        />
        <a className="demos__expand" href={demo.src} target="_blank" rel="noreferrer">
          Ver en grande
          <Icon name="arrow-up-right-light" size={16} />
        </a>
      </div>
    </div>
  )
}

function WebPanels() {
  const [active, setActive] = useState(0)
  const panel = webPanels[active]
  return (
    <div className="demos">
      <div className="demos__tabs" role="tablist" aria-label="Paneles web">
        {webPanels.map((p, i) => (
          <button
            key={p.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`demos__tab${i === active ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div className="shot">
        <BrowserBar address={panel.address} />
        <img
          key={panel.src}
          className="shot__img"
          src={panel.src}
          width={panel.width}
          height={panel.height}
          alt={panel.alt}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  )
}

const platforms = [
  {
    icon: 'app-window',
    title: 'Paneles web',
    text: 'Paneles para gestión interna, conectados a un backend y pensados para usarse desde el navegador.',
    uses: ['Paneles de gestión', 'Ventas y corte', 'Inventario y deudas'],
    tag: 'Navegador / responsive',
    device: 'web' as const,
  },
  {
    icon: 'smartphone',
    title: 'Aplicaciones Android',
    text: 'Experiencias móviles pensadas para tareas del día a día, con enfoque en Android y navegación táctil.',
    uses: ['Apps de gestión', 'Consulta y registro', 'Conexión con backend'],
    tag: 'Android / Kotlin',
    device: 'phone' as const,
  },
]

export function Platforms() {
  return (
    <section className="section section--mist section--tight-top">
      <SectionIndex>05 / WEB + MÓVIL</SectionIndex>
      <div className="section__intro">
        <h2 className="h2">
          Sistemas de gestión,
          <br />
          en cada pantalla.
        </h2>
        <p className="section__note">
          Paneles web, aplicaciones móviles y experiencias conectadas: un mismo enfoque para resolver necesidades de
          gestión.
        </p>
      </div>
      <div className="platforms">
        {platforms.map((p) => (
          <article key={p.title} className={`platform platform--${p.device}`}>
            <div className="platform__content">
              <Icon name={p.icon} size={28} />
              <h3 className="platform__title">{p.title}</h3>
              <p className="platform__text">{p.text}</p>
              <ul className="platform__uses">
                {p.uses.map((u) => (
                  <li key={u}>↗&nbsp;&nbsp;{u}</li>
                ))}
              </ul>
              <Tag>{p.tag}</Tag>
            </div>
            {p.device === 'phone' ? <MobileDemos /> : <WebPanels />}
          </article>
        ))}
      </div>
      <p className="mono-note">Las capturas y los videos usan datos de ejemplo · El alcance y la plataforma se definen según cada proyecto.</p>
    </section>
  )
}
