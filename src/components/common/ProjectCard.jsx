import { Code2, ExternalLink, FolderGit2, Sparkles } from 'lucide-react'
import Button from '@/components/common/Button'
import './ProjectCard.css'

/**
 * Reusable project showcase card with optional featured emphasis, technology badges, and links.
 */
function ProjectCard({
  title,
  description,
  technologies = [],
  featured = false,
  githubUrl = '',
  liveUrl = '',
}) {
  const hasLinks = Boolean(githubUrl || liveUrl)

  return (
    <article className={`project-card ${featured ? 'project-card--featured' : ''}`}>
      <div className="project-card__top">
        <div className="project-card__icon" aria-hidden="true">
          <FolderGit2 size={20} strokeWidth={1.75} />
        </div>

        {featured && (
          <span className="project-card__badge">
            <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
            <span>Featured Project</span>
          </span>
        )}
      </div>

      <h3 className="project-card__title">{title}</h3>

      <p className="project-card__description">{description}</p>

      <ul className="project-card__tech" aria-label={`Technologies used in ${title}`}>
        {technologies.map((tech) => (
          <li key={tech} className="project-card__tech-item">
            {tech}
          </li>
        ))}
      </ul>

      <div className="project-card__footer">
        {hasLinks ? (
          <div className="project-card__actions">
            {githubUrl && (
              <Button
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
                icon={Code2}
                iconPosition="left"
              >
                GitHub
              </Button>
            )}
            {liveUrl && (
              <Button
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="sm"
                icon={ExternalLink}
              >
                Live Demo
              </Button>
            )}
          </div>
        ) : (
          <span className="project-card__status">Repository &amp; demo links coming soon</span>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
