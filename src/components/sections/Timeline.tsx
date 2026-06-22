import { certifications } from '../../data/timeline'
import ScrollReveal from '../ui/ScrollReveal'
import './sections.css'
import './Timeline.css'

export default function Timeline() {
  return (
    <section className="section" id="timeline">
      <ScrollReveal>
        <p className="section__index">04 — certificações</p>
        <h2 className="section__title">A trilha</h2>
      </ScrollReveal>

      <ol className="timeline">
        {certifications.map((cert, i) => (
          <ScrollReveal key={cert.name} delay={0.1 * i}>
            <li className={`timeline__item timeline__item--${cert.status}`}>
              <span className="timeline__marker" />
              <div className="timeline__content">
                <span className="timeline__status">[{cert.label}]</span>
                <span className="timeline__name">{cert.name}</span>
              </div>
            </li>
          </ScrollReveal>
        ))}
      </ol>
    </section>
  )
}
