import { Icon, SectionIndex, Tag } from '../components/ui'

const days = [
  ['L', '12'],
  ['M', '13'],
  ['X', '14'],
  ['J', '15'],
  ['V', '16'],
]
const activities = [
  ['9:00', 'Planificar proyecto'],
  ['11:00', 'Revisar una idea'],
  ['13:00', 'Tiempo de estudio'],
]

function AgendaScreen() {
  return (
    <div className="agenda__screen">
      <div className="agenda__brand">
        <strong>agenda.</strong>
        <span className="agenda__profile" />
      </div>
      <p className="agenda__date">Tu día, organizado.</p>
      <div className="agenda__week">
        {days.map(([d, n]) => (
          <div key={d} className={`agenda__day${d === 'M' ? ' is-active' : ''}`}>
            <span>{d}</span>
            <span>{n}</span>
          </div>
        ))}
      </div>
      {activities.map(([h, name]) => (
        <div key={h} className="agenda__activity">
          <span>{h}</span>
          <span>{name}</span>
        </div>
      ))}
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
          <article key={p.title} className="platform">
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
            <div className={`agenda agenda--${p.device}`} aria-hidden="true">
              <AgendaScreen />
            </div>
          </article>
        ))}
      </div>
      <p className="mono-note">Ejemplos de diseño, no son proyectos míos · El alcance y la plataforma se definen según cada proyecto.</p>
    </section>
  )
}
