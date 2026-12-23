import { ArrowUpRight, Mail } from 'lucide-react'
import { CONTACT_DATA } from '@/data/portfolioData'
import SectionHeader from '@/components/common/SectionHeader'
import { GitHubIcon, LinkedInIcon } from '@/components/common/SocialIcons'
import './ContactSection.css'

/**
 * Contact section with direct email, LinkedIn, and GitHub links.
 */
function ContactSection() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-section__divider" aria-hidden="true" />

        <div className="contact-section__header">
          <SectionHeader
            eyebrow={CONTACT_DATA.eyebrow}
            heading={CONTACT_DATA.heading}
            headingId="contact-heading"
          />
          <p className="contact-section__description">{CONTACT_DATA.description}</p>
        </div>

        <div className="contact-grid">
          <a
            href={`mailto:${CONTACT_DATA.email}`}
            className="contact-card"
            aria-label={`Send email to ${CONTACT_DATA.email}`}
          >
            <div className="contact-card__top">
              <div className="contact-card__icon" aria-hidden="true">
                <Mail size={20} strokeWidth={1.75} />
              </div>
              <ArrowUpRight className="contact-card__arrow" size={18} aria-hidden="true" />
            </div>
            <p className="contact-card__label">Email</p>
            <p className="contact-card__value">{CONTACT_DATA.email}</p>
          </a>

          <a
            href={CONTACT_DATA.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            aria-label="Visit Dhivya's LinkedIn profile"
          >
            <div className="contact-card__top">
              <div className="contact-card__icon" aria-hidden="true">
                <LinkedInIcon size={20} />
              </div>
              <ArrowUpRight className="contact-card__arrow" size={18} aria-hidden="true" />
            </div>
            <p className="contact-card__label">{CONTACT_DATA.linkedin.label}</p>
            <p className="contact-card__value">{CONTACT_DATA.linkedin.handle}</p>
          </a>

          <a
            href={CONTACT_DATA.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            aria-label="Visit Dhivya's GitHub profile"
          >
            <div className="contact-card__top">
              <div className="contact-card__icon" aria-hidden="true">
                <GitHubIcon size={20} />
              </div>
              <ArrowUpRight className="contact-card__arrow" size={18} aria-hidden="true" />
            </div>
            <p className="contact-card__label">{CONTACT_DATA.github.label}</p>
            <p className="contact-card__value">{CONTACT_DATA.github.handle}</p>
          </a>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
