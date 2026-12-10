import { profile, socials } from '../data/portfolio'
import { Icon } from '../components/ui'

export function Contact() {
  return (
    <section className="section contact" id="contacto">
      <div className="section__header">
        <p className="contact__index">08 / CONECTEMOS</p>
        <p className="contact__descriptor">UNA IDEA ES UN BUEN COMIENZO.</p>
      </div>
      <div className="contact__grid">
        <div className="contact__invite">
          <h2 className="contact__title">
            ¿Trabajamos
            <br />
            juntos?
          </h2>
          <p className="contact__text">
            Disponible para integrarme a equipos de desarrollo o colaborar en proyectos a medida.
            <br />
            Escríbeme si buscas perfil backend o full-stack, o si tienes una idea que quieras llevar a producción.
          </p>
          <a className="contact__email" href={`mailto:${profile.email}`}>
            {profile.email}
            <Icon name="arrow-up-right-xl" size={30} />
          </a>
        </div>
        <ul className="contact__socials">
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.url || undefined} target="_blank" rel="noreferrer" aria-disabled={!s.url}>
                <Icon name={s.icon} size={23} />
                <span className="contact__social-data">
                  <span className="contact__social-name">{s.name}</span>
                  <span className="contact__social-link">{s.label}</span>
                </span>
                <Icon name="arrow-up-right-contact" size={20} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
