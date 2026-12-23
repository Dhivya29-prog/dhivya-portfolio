import { CONTACT_DATA, FOOTER_DATA } from '@/data/portfolioData'
import { GitHubIcon, LinkedInIcon } from '@/components/common/SocialIcons'
import './Footer.css'

/**
 * Minimal editorial footer with branding, social links, and copyright.
 */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <a href="#home" className="footer__brand" aria-label="Back to top">
            {FOOTER_DATA.brand}
            <span className="footer__brand-dot">.</span>
          </a>

          <div className="footer__socials">
            <a
              href={CONTACT_DATA.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <LinkedInIcon size={18} />
            </a>

            <a
              href={CONTACT_DATA.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              aria-label="GitHub"
              title="GitHub"
            >
              <GitHubIcon size={18} />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">{FOOTER_DATA.copyright}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
