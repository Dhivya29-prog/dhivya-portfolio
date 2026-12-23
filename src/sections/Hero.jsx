import { ArrowRight, Mail } from 'lucide-react'
import { HERO_DATA } from '@/data/portfolioData'
import Button from '@/components/common/Button'
import './Hero.css'

/**
 * Editorial hero section introducing Dhivya with primary CTAs and a portrait placeholder.
 */
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <p className="section-label animate-fade-up">{HERO_DATA.introLabel}</p>

          <h1 className="hero__title animate-fade-up delay-1">{HERO_DATA.name}</h1>

          <p className="hero__headline animate-fade-up delay-2">{HERO_DATA.headline}</p>

          <p className="hero__intro animate-fade-up delay-3">{HERO_DATA.introduction}</p>

          <p className="hero__supporting animate-fade-up delay-4">{HERO_DATA.supportingText}</p>

          <div className="hero__actions animate-fade-up delay-5">
            <Button
              href={HERO_DATA.primaryCta.href}
              variant="primary"
              size="md"
              icon={ArrowRight}
            >
              {HERO_DATA.primaryCta.label}
            </Button>

            <Button
              href={HERO_DATA.secondaryCta.href}
              variant="secondary"
              size="md"
              icon={Mail}
              iconPosition="left"
            >
              {HERO_DATA.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="hero__visual animate-fade-up delay-2">
          <div className="hero__frame">
            <span className="hero__frame-corner hero__frame-corner--tl" aria-hidden="true" />
            <span className="hero__frame-corner hero__frame-corner--br" aria-hidden="true" />

            <img
              src={HERO_DATA.profileImage.src}
              alt={HERO_DATA.profileImage.alt}
              className="hero__photo"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
