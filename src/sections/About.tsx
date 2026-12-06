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
          Soy {profile.name}, tengo 23 años y estudio Ingeniería en Desarrollo y Gestión de Software en la UTJ.
          Termino en abril de 2027. Lo que más he hecho es backend con Laravel: APIs, lógica de negocio y bases de
          datos. En frontend trabajo con React, aunque ahí todavía me siento menos fuerte.
        </p>
        <p className="about__text">
          Busco una estadía de enero a abril de 2027, tiempo completo, en Guadalajara o en modalidad híbrida, y mi
          primer trabajo como desarrollador.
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
