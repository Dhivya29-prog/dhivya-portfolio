import { PROJECTS_DATA } from '@/data/portfolioData'
import SectionHeader from '@/components/common/SectionHeader'
import ProjectCard from '@/components/common/ProjectCard'
import './ProjectsSection.css'

/**
 * Projects Showcase section arranged in a balanced 2-column desktop grid.
 */
function ProjectsSection() {
  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="projects-section__divider" aria-hidden="true" />

        <SectionHeader
          eyebrow={PROJECTS_DATA.eyebrow}
          heading={PROJECTS_DATA.heading}
          headingId="projects-heading"
        />

        <div className="projects-grid">
          {PROJECTS_DATA.items.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              featured={project.featured}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
