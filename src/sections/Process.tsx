import { process } from '../data/portfolio'
import { Icon, SectionIndex } from '../components/ui'

export function Process() {
  return (
    <section className="section section--paper">
      <SectionIndex>06 / CÓMO TRABAJARÍAMOS</SectionIndex>
      <div className="section__intro">
        <h2 className="h2">
          Primero entender.
          <br />
          Después, desarrollar.
        </h2>
        <p className="section__note section__note--process">
          Un proceso propuesto para dar claridad al alcance, compartir avances y construir con intención.
        </p>
      </div>
      <ol className="columns columns--light">
        {process.map((step, i) => (
          <li key={step.name} className="column column--step">
            <div className="column__head">
              <span className="step__number">{String(i + 1).padStart(2, '0')}</span>
              <Icon name="arrow-right" size={20} />
            </div>
            <h3 className="step__name">{step.name}</h3>
            <p className="step__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
