import { profile } from '../data/portfolio'
import { Icon, SectionIndex } from '../components/ui'

const navLinks = [
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Sobre mí', href: '#sobre-mi' },
]

const areas = ['BACKEND / sistemas', 'FRONTEND / interfaces', 'WEB / productos', 'MÓVIL / experiencias']

export function Hero() {
  return (
    <header className="hero" id="inicio">
      <nav className="nav" aria-label="Principal">
        <a className="nav__identity" href="#inicio">
          <span className="nav__symbol" aria-hidden="true">[n.]</span>
          <span className="nav__name">{profile.name}</span>
        </a>
        <div className="nav__links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">
              {l.label}
            </a>
          ))}
          <a className="button button--ghost" href="#contacto">
            Hablemos
            <Icon name="arrow-up-right-light" size={18} />
          </a>
        </div>
      </nav>

      <div className="hero__intro">
        <SectionIndex tone="dark">{profile.role}</SectionIndex>
        <h1 className="hero__title">
          <span className="hero__mono">Developer Software</span>
          <span className="hero__name">{profile.shortName}</span>
        </h1>
        <p className="hero__lead">{profile.intro}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#proyectos">
            Explorar proyectos
            <Icon name="arrow-up-right-light" size={18} />
          </a>
          <a className="button button--ghost" href={profile.cvUrl} download>
            Descargar CV
          </a>
          <a className="button button--ghost" href="#contacto">
            Contactar
            <Icon name="arrow-up-right-light" size={18} />
          </a>
        </div>
      </div>

      <ul className="hero__areas">
        {areas.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </header>
  )
}
