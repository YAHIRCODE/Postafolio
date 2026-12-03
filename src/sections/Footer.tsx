import { profile } from '../data/portfolio'
import { Icon } from '../components/ui'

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
        <p className="footer__copy">© 2027 {profile.name} · PORTAFOLIO PERSONAL</p>
        <p>Proyectos de ejemplo · Enlaces y datos personalizables</p>
      </div>
    </footer>
  )
}
