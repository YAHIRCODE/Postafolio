import { profile } from '../data/portfolio'
import { Icon } from '../components/ui'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <p className="footer__name">{profile.name}</p>
        <p className="footer__motto">SISTEMAS DE GESTIÓN A MEDIDA.</p>
        <a className="footer__top-link" href="#inicio">
          Volver arriba
          <Icon name="arrow-up" size={20} />
        </a>
      </div>
      <div className="footer__bottom">
        <p className="footer__copy">
          © {year} {profile.name} · PORTAFOLIO PERSONAL
        </p>
        <p>Hecho con React + TypeScript</p>
      </div>
    </footer>
  )
}
