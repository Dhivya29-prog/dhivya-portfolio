import { SKILLS_DATA } from '@/data/portfolioData'
import SectionHeader from '@/components/common/SectionHeader'
import SkillCategoryCard from '@/components/common/SkillCategoryCard'
import './SkillsSection.css'

/**
 * Technical Skills section organized into clean category cards.
 */
function SkillsSection() {
  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="skills-section__divider" aria-hidden="true" />

        <SectionHeader
          eyebrow={SKILLS_DATA.eyebrow}
          heading={SKILLS_DATA.heading}
          headingId="skills-heading"
        />

        <div className="skills-grid">
          {SKILLS_DATA.categories.map((category) => (
            <SkillCategoryCard
              key={category.id}
              title={category.title}
              icon={category.icon}
              skills={category.skills}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
