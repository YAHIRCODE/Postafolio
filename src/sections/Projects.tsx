import { projects, type Project } from '../data/portfolio'
import { BrowserBar, Icon, SectionIndex, Tag } from '../components/ui'

function StorePreview() {
  return (
    <div className="preview preview--split">
      <div className="split__screen">
        <img
          src="/images/abarrotes-login.png"
          alt="Pantalla de inicio de sesión del sistema Abarrotes Katy"
          loading="lazy"
          decoding="async"
        />
      </div>
      <img className="split__photo" src="/images/abarrotes-tienda.jpg" alt="" loading="lazy" decoding="async" />
    </div>
  )
}

function EasyLunchPreview() {
  return (
    <div className="preview preview--shot">
      <img
        src="/images/easylunch-inicio.jpg"
        alt="Página de inicio de EasyLunch: Tu comida de la semana, resuelta"
        loading="lazy"
        decoding="async"
      />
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

const previews = { store: StorePreview, dashboard: DashboardPreview, easylunch: EasyLunchPreview }

function ProjectCard({ project }: { project: Project }) {
  const Preview = previews[project.preview]
  return (
    <article className="project">
      <Preview />
      <div className="project__meta">
        <span className="project__category">{project.category}</span>
        <span className="project__kind">{project.kind}</span>
      </div>
      <h3 className="project__name">{project.name}</h3>
      <p className="project__desc">{project.description}</p>
      {project.note && <p className="project__note">{project.note}</p>}
      <div className="tags">
        {project.stack.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <div className="project__links">
        {project.demoUrl && (
          <a className="project__link project__link--demo" href={project.demoUrl} target="_blank" rel="noreferrer">
            Ver sitio en línea
            <Icon name="arrow-up-right-dark" size={20} />
          </a>
        )}
        {project.repoUrl ? (
          <a className="project__link" href={project.repoUrl} target="_blank" rel="noreferrer">
            {project.repoUrl.replace(/^https:\/\/(www\.)?/, '')}
            <Icon name="arrow-up-right-dark" size={20} />
          </a>
        ) : (
          <p className="project__link project__link--muted">Repositorio privado</p>
        )}
        {project.collaborator && (
          <a className="project__link" href={project.collaborator.url} target="_blank" rel="noreferrer">
            {project.collaborator.label}
            <Icon name="arrow-up-right-dark" size={20} />
          </a>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section className="section section--paper" id="proyectos">
      <SectionIndex>01 / PROYECTOS DESTACADOS</SectionIndex>
      <div className="section__intro">
        <h2 className="h2">Proyectos destacados</h2>
        <p className="section__note section__note--sm">
          Demos en línea y proyectos en los que he trabajado. Las demos usan datos de ejemplo.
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
