import { projects } from '../../data/projects'
import ProjectCard from '../ui/ProjectCard'
import ScrollReveal from '../ui/ScrollReveal'
import './sections.css'
import './Projects.css'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <ScrollReveal>
        <p className="section__index">03 — projetos</p>
        <h2 className="section__title">O que foi construído</h2>
      </ScrollReveal>

      <div className="projects__grid">
        {projects.map((project, i) => (
          <ScrollReveal key={project.id} delay={0.1 * i}>
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
