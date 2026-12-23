import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/sections/Hero'
import Highlights from '@/sections/Highlights'
import AboutPreview from '@/sections/AboutPreview'
import AboutSection from '@/sections/AboutSection'
import SkillsSection from '@/sections/SkillsSection'
import ProjectsSection from '@/sections/ProjectsSection'
import CertificationsSection from '@/sections/CertificationsSection'
import ContactSection from '@/sections/ContactSection'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <AboutPreview />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
