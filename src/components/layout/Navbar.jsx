import { useEffect, useState } from 'react'
import { FileText, Menu, X } from 'lucide-react'
import { NAV_LINKS, RESUME_URL } from '@/data/portfolioData'
import Button from '@/components/common/Button'
import './Navbar.css'

/**
 * Sticky top navigation bar with smooth section scrolling and responsive mobile drawer.
 */
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 860 && isMenuOpen) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [isMenuOpen])

  const handleNavClick = (href) => {
    setActiveSection(href)
    setIsMenuOpen(false)
  }

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={() => handleNavClick('#home')}
          aria-label="Dhivya portfolio home"
        >
          DHIVYA<span className="navbar__brand-dot">.</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`navbar__link ${activeSection === link.href ? 'navbar__link--active' : ''}`}
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <Button
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
            size="sm"
            icon={FileText}
            iconPosition="left"
            className="navbar__resume-desktop"
            title="View Resume (PDF)"
          >
            Resume
          </Button>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`navbar__mobile ${isMenuOpen ? 'navbar__mobile--open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <div className="container navbar__mobile-inner">
          <ul className="navbar__mobile-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`navbar__mobile-link ${activeSection === link.href ? 'navbar__mobile-link--active' : ''}`}
                  onClick={() => handleNavClick(link.href)}
                  tabIndex={isMenuOpen ? 0 : -1}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <Button
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="md"
            icon={FileText}
            iconPosition="left"
            onClick={() => setIsMenuOpen(false)}
            tabIndex={isMenuOpen ? 0 : -1}
            className="navbar__mobile-resume"
          >
            Resume
          </Button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
