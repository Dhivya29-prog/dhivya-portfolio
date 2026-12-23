import { ArrowRight } from 'lucide-react'
import { ABOUT_PREVIEW_DATA } from '@/data/portfolioData'
import Button from '@/components/common/Button'
import './AboutPreview.css'

/**
 * Concise editorial About preview section.
 */
function AboutPreview() {
  return (
    <section id="about" className="about-preview">
      <div className="container">
        <div className="about-preview__card">
          <div className="about-preview__header">
            <span className="section-label">{ABOUT_PREVIEW_DATA.eyebrow}</span>
            <h2 className="about-preview__heading">{ABOUT_PREVIEW_DATA.heading}</h2>
          </div>

          <div className="about-preview__body">
            <p className="about-preview__text">{ABOUT_PREVIEW_DATA.description}</p>

            <div className="about-preview__action">
              <Button
                href={ABOUT_PREVIEW_DATA.ctaHref}
                variant="ghost"
                size="sm"
                icon={ArrowRight}
              >
                {ABOUT_PREVIEW_DATA.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPreview
