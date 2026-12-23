import { Award, Cloud, GraduationCap } from 'lucide-react'
import './HighlightCard.css'

const ICON_MAP = {
  award: Award,
  'graduation-cap': GraduationCap,
  cloud: Cloud,
}

/**
 * Displays a concise academic or credential highlight.
 */
function HighlightCard({ value, label, icon, index = 0 }) {
  const IconComponent = ICON_MAP[icon] || Award

  return (
    <article
      className="highlight-card animate-fade-up"
      style={{ animationDelay: `${260 + index * 90}ms` }}
    >
      <div className="highlight-card__icon-wrap" aria-hidden="true">
        <IconComponent size={20} strokeWidth={1.75} />
      </div>
      <div className="highlight-card__content">
        <p className="highlight-card__value">{value}</p>
        <p className="highlight-card__label">{label}</p>
      </div>
    </article>
  )
}

export default HighlightCard
