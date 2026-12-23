import {
  BarChart2,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Network,
  TableProperties,
  TrendingUp,
} from 'lucide-react'
import './SkillCategoryCard.css'

const ICON_MAP = {
  code: Code2,
  database: Database,
  table: TableProperties,
  chart: BarChart2,
  cpu: Cpu,
  network: Network,
  trending: TrendingUp,
  cloud: Cloud,
  globe: Globe,
  git: GitBranch,
}

/**
 * Reusable category card displaying a skill domain and its associated skill pills.
 */
function SkillCategoryCard({ title, icon, skills }) {
  const IconComponent = ICON_MAP[icon] || Code2

  return (
    <article className="skill-card">
      <div className="skill-card__header">
        <div className="skill-card__icon" aria-hidden="true">
          <IconComponent size={19} strokeWidth={1.75} />
        </div>
        <h3 className="skill-card__title">{title}</h3>
      </div>

      <ul className="skill-card__list" aria-label={`${title} skills`}>
        {skills.map((skill) => (
          <li key={skill} className="skill-card__pill">
            {skill}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default SkillCategoryCard
