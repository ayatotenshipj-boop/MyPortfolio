import { skillCategories } from '../../data/skills'
import ScrollReveal from '../ui/ScrollReveal'
import './sections.css'
import './Skills.css'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <ScrollReveal>
        <p className="section__index">02 — skills</p>
        <h2 className="section__title">Arsenal técnico</h2>
      </ScrollReveal>

      <div className="skills__grid">
        {skillCategories.map((cat, i) => (
          <ScrollReveal key={cat.title} delay={0.1 * i}>
            <div className="skills__cat">
              <h3 className="skills__cat-title">{cat.title}</h3>
              <ul className="skills__chips">
                {cat.skills.map((skill) => (
                  <li className="skills__chip" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
