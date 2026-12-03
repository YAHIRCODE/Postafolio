import { Icon, SectionIndex, Tag } from '../components/ui'

const capabilities = [
  { name: 'APIs y lógica de negocio', text: 'Servicios REST, validación de datos y documentación.' },
  { name: 'Datos bien estructurados', text: 'Modelado relacional, consultas y persistencia.' },
  { name: 'Acceso y calidad', text: 'Autenticación, roles y pruebas de funcionalidades.' },
]

const flow = [
  { icon: 'monitor', label: 'Tienda' },
  { icon: 'server', label: 'Backend', active: true },
  { icon: 'database', label: 'Inventario' },
]

const routes = [
  ['GET', '/api/ventas', 'Consultar'],
  ['POST', '/api/deudas', 'Crear'],
  ['PATCH', '/api/corte/:id', 'Actualizar'],
]

export function Backend() {
  return (
    <section className="section section--ink" id="especialidades">
      <div className="section__header">
        <SectionIndex tone="dark">03 / BACKEND</SectionIndex>
        <p className="section__descriptor">LO QUE NO SE VE. LO QUE LO HACE POSIBLE.</p>
      </div>

      <div className="split">
        <div className="backend__focus">
          <h2 className="h2 h2--lg">Prácticas de backend</h2>
          <p className="backend__intro">
            Me enfoco en construir sistemas de gestión a medida para negocios, combinando backend, frontend y
            experiencias móviles.
          </p>
          <ol className="capabilities">
            {capabilities.map((c, i) => (
              <li key={c.name}>
                <span className="capabilities__index">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="capabilities__name">{c.name}</p>
                  <p className="capabilities__text">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="schema">
          <div className="schema__head">
            <span>arquitectura / abarrotes-katy</span>
            <Icon name="workflow" size={20} />
          </div>
          <div className="schema__flow">
            {flow.map((s, i) => (
              <div key={s.label} className="schema__stage">
                <div className={`schema__service${s.active ? ' is-active' : ''}`}>
                  <Icon name={s.icon} size={26} />
                  <span>{s.label}</span>
                </div>
                {i < flow.length - 1 && (
                  <span className="schema__arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="tags">
            {['Validación', 'Autenticación', 'Persistencia'].map((t) => (
              <Tag key={t} tone="dark">
                {t}
              </Tag>
            ))}
          </div>
          <hr className="schema__sep" />
          <p className="schema__label">CONTRATO / RUTAS</p>
          <ul className="routes">
            {routes.map(([m, p, op]) => (
              <li key={p}>
                <span className="routes__method">{m}</span>
                <span className="routes__path">{p}</span>
                <span className="routes__op">{op}</span>
              </li>
            ))}
          </ul>
          <p className="schema__note">
            Diagrama conceptual de un sistema de gestión.
            <br />
            No representa infraestructura de un cliente.
          </p>
        </div>
      </div>
    </section>
  )
}
