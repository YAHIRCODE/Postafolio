import { skills } from '../data/portfolio'
import { SectionIndex, TechLogos } from '../components/ui'

export function Skills() {
  return (
    <section className="section section--ink section--compact" id="skills">
      <div className="section__intro">
        <div className="skills__title">
          <SectionIndex tone="dark">02 / CAJA DE HERRAMIENTAS</SectionIndex>
          <h2 className="h2 h2--sm">Skills</h2>
        </div>
        <p className="section__note section__note--sm section__note--narrow">
          Lo que he usado en mis proyectos.
        </p>
      </div>
      <div className="columns">
        {skills.map((s, i) => (
          <div key={s.group} className="column">
            <div className="column__head">
              <h3>{s.group}</h3>
              <span>{String(i + 1).padStart(2, '0')}</span>
            </div>
            <ul className="column__list">
              {s.items.map((it) => (
                <li key={it}>
                  <TechLogos text={it} size={18} />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
