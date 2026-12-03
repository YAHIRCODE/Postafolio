import { BrowserBar, Icon, SectionIndex } from '../components/ui'

const principles = [
  { icon: 'panels-top-left', label: 'Componentes reutilizables' },
  { icon: 'smartphone-sm', label: 'Diseño responsive' },
  { icon: 'accessibility', label: 'Semántica y accesibilidad' },
]

export function Frontend() {
  return (
    <section className="section section--mist" id="especialidades">
      <div className="section__header">
        <SectionIndex>03 / FRONTEND</SectionIndex>
        <p className="section__descriptor">DEL SISTEMA A LA EXPERIENCIA.</p>
      </div>

      <div className="split split--center">
        <div className="showcase" aria-hidden="true">
          <div className="showcase__note">
            <span>ÓRBITA / INTERFAZ DE EJEMPLO</span>
            <span>DESKTOP ↔ MÓVIL</span>
          </div>
          <div className="mock-app mock-app--lg">
            <BrowserBar address="proyecto.local / espacio" />
            <div className="mock-app__body">
              <div className="mock-app__nav">
                <strong>órbita.</strong>
                <span>Inicio</span>
                <span className="is-active">Proyectos</span>
                <span>Calendario</span>
                <span>Equipo</span>
              </div>
              <div className="mock-app__panel">
                <div className="mock-app__head">
                  <span className="mock-app__title">Mi espacio de trabajo</span>
                  <span className="mock-app__avatar">TN</span>
                </div>
                <p className="mock-app__sub">Todo lo que estás construyendo, en un lugar.</p>
                <div className="mock-app__stats">
                  {[
                    ['06', 'Proyectos'],
                    ['12', 'Pendientes'],
                    ['03', 'En revisión'],
                  ].map(([v, l]) => (
                    <div key={l} className="mock-app__stat">
                      <b>{v}</b>
                      <small>{l}</small>
                    </div>
                  ))}
                </div>
                <p className="mock-app__list-title">Proyectos recientes</p>
                <div className="mock-app__row">
                  <span className="mock-app__id" />
                  <span className="mock-app__row-name">Rediseño de la tienda</span>
                  <span className="mock-app__state">En curso</span>
                </div>
                <div className="mock-app__row">
                  <span className="mock-app__id mock-app__id--alt" />
                  <span className="mock-app__row-name">Biblioteca de componentes</span>
                  <span className="mock-app__state">Revisión</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="focus">
          <h2 className="h2 h2--lg">
            Paneles y apps
            <br />
            que se usan.
          </h2>
          <p className="focus__text">
            Diseño interfaces pensadas para usarse en distintos dispositivos: paneles web, aplicaciones móviles y
            experiencias conectadas a datos.
          </p>
          <ul className="principles">
            {principles.map((p) => (
              <li key={p.label}>
                <Icon name={p.icon} size={20} />
                {p.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="section__footer">
        <p>El mismo cuidado por dentro y por fuera.</p>
        <p className="mono-accent">COMPONENTES + DATOS + EXPERIENCIA</p>
      </div>
    </section>
  )
}
