import { HIGHLIGHTS_DATA } from '@/data/portfolioData'
import HighlightCard from '@/components/common/HighlightCard'
import './Highlights.css'

/**
 * Quick highlights strip showcasing key academic and certification milestones.
 */
function Highlights() {
  return (
    <section className="highlights" aria-label="Quick highlights">
      <div className="container">
        <div className="highlights__grid">
          {HIGHLIGHTS_DATA.map((item, index) => (
            <HighlightCard
              key={item.id}
              value={item.value}
              label={item.label}
              icon={item.icon}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Highlights
