import { Icon, SectionIndex, Tag } from '../components/ui'

const capabilities = [
  {
    name: 'APIs y acceso',
    text: 'API REST en Laravel con Sanctum (tokens Bearer), roles y permisos.',
  },
  {
    name: 'Lógica de negocio',
    text: 'Ventas con transacciones y bloqueo de filas (lockForUpdate), inventario, cancelaciones sin duplicar stock, corte de caja, deudas de clientes y proveedores, y reparto de pagos por línea cuidando el redondeo.',
  },
  { name: 'Datos y reportes', text: 'MySQL y PostgreSQL. Reportes en PDF y Excel.' },
  {
    name: 'Despliegue',
    text: 'Docker, Nginx y PostgreSQL en un droplet propio de DigitalOcean. Resolví una caída de producción rastreando los logs hasta el orden de arranque del servicio.',
  },
  {
    name: 'Revisión de seguridad',
    text: 'Análisis con OWASP ZAP aplicado a mi sistema Abarrotes Katy, en un curso de la universidad: revisé 15 alertas.',
  },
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
          <p className="backend__intro">Es mi especialidad principal. Esto es lo que he implementado en proyectos reales:</p>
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
