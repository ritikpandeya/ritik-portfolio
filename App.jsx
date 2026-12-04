import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import ProjectSection from './sections/ProjectSection.jsx'
import SkillsSection from './sections/SkillsSection.jsx'
import CertificationsSection from './sections/CertificationsSection.jsx'
import EducationSection from './sections/EducationSection.jsx'
import ContactSection from './sections/ContactSection.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <ProjectSection />
        <SkillsSection />
        <CertificationsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
