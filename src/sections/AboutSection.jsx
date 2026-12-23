import { Award, GraduationCap, MapPin } from 'lucide-react'
import {
  ABOUT_SECTION_DATA,
  EDUCATION_DATA,
  INTERESTS_DATA,
} from '@/data/portfolioData'
import SectionHeader from '@/components/common/SectionHeader'
import InterestCard from '@/components/common/InterestCard'
import './AboutSection.css'

/**
 * Full About Me, Education, and Areas of Interest section.
 */
function AboutSection() {
  return (
    <section id="about-details" className="about-section" aria-labelledby="about-me-heading">
      <div className="container">
        {/* 1. About Me */}
        <div className="about-me">
          <div className="about-me__intro">
            <SectionHeader
              eyebrow={ABOUT_SECTION_DATA.eyebrow}
              heading={ABOUT_SECTION_DATA.heading}
              subheading={ABOUT_SECTION_DATA.subheading}
              headingId="about-me-heading"
            />
          </div>

          <div className="about-me__narrative">
            {ABOUT_SECTION_DATA.paragraphs.map((paragraph, index) => (
              <p key={index} className="about-me__paragraph">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="section-divider" aria-hidden="true" />

        {/* 2. Education */}
        <div className="education-block">
          <SectionHeader
            eyebrow={EDUCATION_DATA.eyebrow}
            heading={EDUCATION_DATA.heading}
          />

          <div className="education-timeline">
            <div className="education-timeline__rail" aria-hidden="true">
              <span className="education-timeline__node" />
              <span className="education-timeline__line" />
            </div>

            <article className="education-card">
              <div className="education-card__top">
                <div className="education-card__icon" aria-hidden="true">
                  <GraduationCap size={22} strokeWidth={1.75} />
                </div>

                <div className="education-card__cgpa">
                  <Award size={15} strokeWidth={1.85} aria-hidden="true" />
                  <span>CGPA: {EDUCATION_DATA.cgpa}</span>
                </div>
              </div>

              <h3 className="education-card__degree">{EDUCATION_DATA.degree}</h3>

              <p className="education-card__institution">
                <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{EDUCATION_DATA.institution}</span>
              </p>
            </article>
          </div>
        </div>

        <div className="section-divider" aria-hidden="true" />

        {/* 3. Areas of Interest */}
        <div className="interests-block">
          <SectionHeader
            eyebrow={INTERESTS_DATA.eyebrow}
            heading={INTERESTS_DATA.heading}
          />

          <div className="interests-grid">
            {INTERESTS_DATA.items.map((item) => (
              <InterestCard
                key={item.id}
                title={item.title}
                description={item.description}
                icon={item.icon}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
