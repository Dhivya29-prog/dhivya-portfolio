import { CheckCircle2, Cloud, ExternalLink } from 'lucide-react'
import Button from '@/components/common/Button'
import './CertificationCard.css'

/**
 * Reusable certification card displaying credential title, issuer, status, and optional certificate link.
 */
function CertificationCard({ name, issuer, status, certificateUrl = '' }) {
  return (
    <article className="cert-card">
      <div className="cert-card__main">
        <div className="cert-card__icon" aria-hidden="true">
          <Cloud size={22} strokeWidth={1.75} />
        </div>

        <div className="cert-card__content">
          <div className="cert-card__title-row">
            <h3 className="cert-card__title">{name}</h3>
            <span className="cert-card__status">
              <CheckCircle2 size={14} strokeWidth={2} aria-hidden="true" />
              <span>{status}</span>
            </span>
          </div>

          <p className="cert-card__issuer">{issuer}</p>
        </div>
      </div>

      {certificateUrl && (
        <div className="cert-card__action">
          <Button
            href={certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
            size="sm"
            icon={ExternalLink}
          >
            View Certificate
          </Button>
        </div>
      )}
    </article>
  )
}

export default CertificationCard
