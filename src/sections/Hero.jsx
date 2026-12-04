import { Github, Linkedin, FileDown } from 'lucide-react'
import { personal, social } from '../data/portfolio.js'
import ExternalLink from '../components/ExternalLink.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <span className="hero__mark" aria-hidden="true">R</span>
        <p className="hero__label">{personal.heroLabel}</p>
        <h1 id="hero-title" className="hero__title">{personal.heroHeading}</h1>
        <p className="hero__text">{personal.heroText}</p>
        <div className="hero__actions">
          <a className="btn btn--solid" href="#projects">View Projects</a>
          <a className="btn btn--ghost" href="#contact">Get in Touch</a>
          <a className="btn btn--ghost" href="/Ritik_Pandey_Software_Developer_Resume.pdf" download="Ritik_Pandey_Software_Developer_Resume.pdf" aria-label="Download Ritik Pandey resume as PDF"><FileDown size={18} aria-hidden="true" /> Download Resume</a>
        </div>
        <div className="hero__foot">
          <p className="hero__avail"><span className="dot" aria-hidden="true" />{personal.availability}</p>
          <p className="hero__social">
            <ExternalLink href={social.github} icon={false} aria-label="Ritik Pandey on GitHub"><Github size={18} aria-hidden="true" /> GitHub</ExternalLink>
            <ExternalLink href={social.linkedin} icon={false} aria-label="Ritik Pandey on LinkedIn"><Linkedin size={18} aria-hidden="true" /> LinkedIn</ExternalLink>
          </p>
        </div>
      </div>
    </section>
  )
}
