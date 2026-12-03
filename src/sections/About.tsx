import { profile } from '../data/portfolio'
import { SectionIndex } from '../components/ui'

export function About() {
  return (
    <section className="section section--mist about" id="sobre-mi">
      <div className="about__card">
        <div className="about__file">
          <span>README.md</span>
          <span>PERSONAL</span>
        </div>
        <p className="about__initials" aria-hidden="true">
          {profile.initials}
        </p>
        <div className="about__profile">
          <p className="about__name">{profile.name}</p>
          <span className="about__role">EN FORMACIÓN</span>
        </div>
      </div>

      <div className="about__body">
        <SectionIndex>07 / SOBRE MÍ</SectionIndex>
        <h2 className="h2 h2--about">
          Desarrollador de sistemas
          <br />
          de gestión a medida.
        </h2>
        <p className="about__text">
          Soy {profile.name} y me enfoco en desarrollar sistemas de gestión a medida para negocios. Me interesa
          construir soluciones que combinen backend, frontend y experiencias móviles.
        </p>
        <p className="about__text">
          Estoy disponible para una estadía profesional de enero a abril de 2027, tiempo completo, en Guadalajara o
          modalidad híbrida. Busco proyectos donde pueda aplicar mis habilidades y seguir creciendo.
        </p>
        <ul className="about__values">
          <li>↗ Curiosidad</li>
          <li>↗ Código claro</li>
          <li>↗ Comunicación</li>
        </ul>
      </div>
    </section>
  )
}
