import { projects, type Project } from '../data/portfolio'
import { BrowserBar, Icon, SectionIndex, Tag } from '../components/ui'

function ApiPreview() {
  return (
    <div className="preview preview--dark" aria-hidden="true">
      <div className="console">
        <div className="console__file">
          <span>abarrotes-katy.http</span>
          <span className="console__status">200 OK</span>
        </div>
        <hr className="console__sep" />
        <p className="console__request">GET /api/ventas/diarias</p>
        <pre className="console__json">{`{
  "tienda": "Abarrotes Katy",
  "ventas": 142,
  "inventario": "actualizado",
  "corte": "listo"
}`}</pre>
      </div>
    </div>
  )
}

function DashboardPreview() {
  return (
    <div className="preview preview--light" aria-hidden="true">
      <div className="mock-app mock-app--sm">
        <BrowserBar address="dipag.local / seguimiento" />
        <div className="mock-app__body">
          <div className="mock-app__nav">
            <strong>dipag.</strong>
            <span>Inicio</span>
            <span className="is-active">Técnicos</span>
            <span>Servicios</span>
            <span>Reportes</span>
          </div>
          <div className="mock-app__panel">
            <div className="mock-app__head">
              <span className="mock-app__title">Seguimiento de técnicos</span>
              <span className="mock-app__avatar">LY</span>
            </div>
            <div className="mock-app__stats">
              {[
                ['12', 'Técnicos'],
                ['08', 'Servicios'],
                ['03', 'En ruta'],
              ].map(([v, l]) => (
                <div key={l} className="mock-app__stat">
                  <b>{v}</b>
                  <small>{l}</small>
                </div>
              ))}
            </div>
            <div className="mock-app__row">
              <span className="mock-app__id" />
              <span className="mock-app__row-name">Dipag · seguimiento</span>
              <span className="mock-app__state">Activo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const repoLabel = project.repoUrl ? project.repoUrl.replace(/^https?:\/\//, '') : 'GitHub / [enlace del proyecto]'
  return (
    <article className="project">
      {project.preview === 'api' ? <ApiPreview /> : <DashboardPreview />}
      <div className="project__meta">
        <span className="project__category">{project.category}</span>
        <span className="project__kind">PROYECTO REAL</span>
      </div>
      <h3 className="project__name">{project.name}</h3>
      <p className="project__desc">{project.description}</p>
      <div className="tags">
        {project.stack.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <a
        className="project__link"
        href={project.repoUrl || undefined}
        target="_blank"
        rel="noreferrer"
        aria-disabled={!project.repoUrl}
      >
        {repoLabel}
        <Icon name="arrow-up-right-dark" size={20} />
      </a>
    </article>
  )
}

export function Projects() {
  return (
    <section className="section section--paper" id="proyectos">
      <SectionIndex>01 / PROYECTOS DESTACADOS</SectionIndex>
      <div className="section__intro">
        <h2 className="h2">proyectos destacados</h2>
        <p className="section__note section__note--sm">
          Selección real de proyectos desarrollados.
          <br />
          Los enlaces y repositorios se pueden actualizar según la disponibilidad.
        </p>
      </div>
      <div className="projects">
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  )
}
