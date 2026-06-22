import type { Project } from '../../data/projects'
import Badge from './Badge'
import ProjectThumb from './ProjectThumb'
import './ProjectCard.css'

/** Card de projeto com glow azul no hover (design system). */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      className="project-card"
      href={project.link}
      target="_blank"
      rel="noreferrer"
    >
      <ProjectThumb id={project.id} />

      <div className="project-card__top">
        <span className="project-card__id">{project.id}</span>
        <span className="project-card__lang">{project.language}</span>
      </div>

      <h3 className="project-card__name">{project.name}</h3>
      <p className="project-card__desc">{project.description}</p>

      <div className="project-card__tags">
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <span className="project-card__link">GitHub →</span>
    </a>
  )
}
