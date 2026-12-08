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

function GeoPreview() {
  return (
    <div className="preview preview--blue" aria-hidden="true">
      <div className="console">
        <div className="console__file">
          <span>easylunch / api v1</span>
          <span className="console__status">200 OK</span>
        </div>
        <hr className="console__sep" />
        <p className="console__request">GET /api/v1/rutas/hoy</p>
        <pre className="console__json">{`{
  "zona": "Norte",
  "pedidos": 24,
  "paradas": 6,
  "estado": "en curso"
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

const previews = { api: ApiPreview, dashboard: DashboardPreview, geo: GeoPreview }

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function VideoPreview({ video }: { video: NonNullable<Project['video']> }) {
  return (
    <div className="preview preview--video">
      <video
        className="preview__video"
        src={video.src}
        poster={video.poster}
        aria-label={video.label}
        muted
        loop
        playsInline
        preload="metadata"
        autoPlay={!prefersReducedMotion}
        controls={prefersReducedMotion}
      />
      <a className="preview__expand" href={video.src} target="_blank" rel="noreferrer">
        Ver en grande
        <Icon name="arrow-up-right-light" size={16} />
      </a>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const Preview = previews[project.preview]
  return (
    <article className="project">
      {project.video ? <VideoPreview video={project.video} /> : <Preview />}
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
