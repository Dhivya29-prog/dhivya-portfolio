import { CERTIFICATIONS_DATA } from '@/data/portfolioData'
import SectionHeader from '@/components/common/SectionHeader'
import CertificationCard from '@/components/common/CertificationCard'
import './CertificationsSection.css'

/**
 * Certifications section showcasing verified credentials.
 */
function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="certifications-section"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <div className="certifications-section__divider" aria-hidden="true" />

        <SectionHeader
          eyebrow={CERTIFICATIONS_DATA.eyebrow}
          heading={CERTIFICATIONS_DATA.heading}
          headingId="certifications-heading"
        />
        <p className="certifications-section__subtitle">{CERTIFICATIONS_DATA.subtitle}</p>

        <div className="certifications-list">
          {CERTIFICATIONS_DATA.items.map((cert) => (
            <CertificationCard
              key={cert.id}
              name={cert.name}
              issuer={cert.issuer}
              status={cert.status}
              certificateUrl={cert.certificateUrl}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default CertificationsSection
