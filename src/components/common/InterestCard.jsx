import { BarChart3, Cpu, Lightbulb, Network } from 'lucide-react'
import './InterestCard.css'

const ICON_MAP = {
  'bar-chart': BarChart3,
  cpu: Cpu,
  network: Network,
  lightbulb: Lightbulb,
}

/**
 * Reusable card highlighting a core area of interest with a Lucide icon.
 */
function InterestCard({ title, description, icon }) {
  const IconComponent = ICON_MAP[icon] || Lightbulb

  return (
    <article className="interest-card">
      <div className="interest-card__icon" aria-hidden="true">
        <IconComponent size={20} strokeWidth={1.75} />
      </div>
      <h3 className="interest-card__title">{title}</h3>
      <p className="interest-card__description">{description}</p>
    </article>
  )
}

export default InterestCard
