import { profile } from '../data/portfolio'
import { SectionIndex } from '../components/ui'

export function About() {
  return (
    <section className="section section--mist about" id="sobre-mi">
      <div className="about__head">
        <SectionIndex>07 / SOBRE MÍ</SectionIndex>
        <h2 className="h2 h2--about">
          Desarrollador de sistemas de gestión a medida.
        </h2>
      </div>

      <div className="about__body">
        <p className="about__text">
          Soy {profile.name}, desarrollador en Guadalajara enfocado en sistemas de gestión a medida. Me especializo
          en backend con Laravel y NestJS —diseñando APIs, lógica de negocio y bases de datos— e integro
          interfaces modernas con React.
        </p>
        <p className="about__text">
          Me interesa participar en proyectos de producto o sistemas empresariales donde pueda aportar en
          arquitectura backend, integración de APIs y despliegue en producción.
        </p>
        <ul className="about__values">
          <li>↗ Curiosidad</li>
          <li>↗ Atención al detalle</li>
          <li>↗ Comunicación</li>
        </ul>
      </div>
    </section>
  )
}
