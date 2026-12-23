import './SectionHeader.css'

/**
 * Reusable editorial section header with eyebrow label, main heading, and optional subheading.
 */
function SectionHeader({ eyebrow, heading, subheading, headingId, className = '' }) {
  return (
    <div className={`section-header ${className}`.trim()}>
      {eyebrow && <span className="section-label">{eyebrow}</span>}
      <h2 id={headingId} className="section-header__title">{heading}</h2>
      {subheading && <p className="section-header__subtitle">{subheading}</p>}
    </div>
  )
}

export default SectionHeader
