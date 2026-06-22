import ScrollReveal from '../ui/ScrollReveal'
import './sections.css'
import './About.css'

const STATS = [
  { value: '20', label: 'anos' },
  { value: '∞', label: 'autodidata' },
  { value: '04', label: 'projetos' },
]

const TAGS = ['Arch Linux nativo', 'Blue Team focus', 'Serra, ES']

export default function About() {
  return (
    <section className="section" id="about">
      <ScrollReveal>
        <p className="section__index">01 — sobre</p>
        <h2 className="section__title">Uma mente orientada a sistemas</h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="about__intro">
          <div className="about__operator" aria-hidden="true">
            <div className="about__operator-frame">
              <img
                className="about__operator-img"
                src={`${import.meta.env.BASE_URL}images/small.webp`}
                alt=""
                loading="lazy"
                draggable={false}
                onError={(e) => {
                  ;(e.currentTarget.closest('.about__operator') as HTMLElement).style.display = 'none'
                }}
              />
              <span className="about__operator-sheen" />
            </div>
            <span className="about__operator-tag">OP — MSTM · caster</span>
          </div>
          <div className="about__text">
            <p className="about__lead">
              Profissional de cybersecurity autodidata baseado em Serra, ES. Foco
              em Blue Team, análise de ameaças e desenvolvimento de ferramentas de
              segurança.
            </p>
            <p className="about__lead about__lead--muted">
              Sem certificação formal por enquanto — só projetos reais, ferramentas
              que escrevi do zero e a teimosia de entender como as coisas quebram.
            </p>
            <ul className="about__tags">
              {TAGS.map((t) => (
                <li className="about__tag" key={t}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ScrollReveal>

      <div className="about__stats">
        {STATS.map((stat, i) => (
          <ScrollReveal key={stat.label} delay={0.1 * (i + 1)}>
            <div className="about__stat">
              <span className="about__stat-value">{stat.value}</span>
              <span className="about__stat-label">{stat.label}</span>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
