import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import { contact, personal, social } from '../data/portfolio.js'
import ExternalLink from '../components/ExternalLink.jsx'

export default function ContactSection() {
  return (
    <section className="section section--contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="contact__title">{contact.heading}</h2>
        <a className="btn btn--solid" href={`mailto:${personal.email}`}>Email me</a>
        <ul className="contact__list">
          <li><Mail size={18} aria-hidden="true" /><a href={`mailto:${personal.email}`}>{personal.email}</a></li>
          <li><Phone size={18} aria-hidden="true" /><a href={`tel:${personal.phone.replace(/[^+\d]/g, '')}`}>{personal.phone}</a></li>
          <li><Linkedin size={18} aria-hidden="true" /><ExternalLink href={social.linkedin} icon={false}>LinkedIn profile</ExternalLink></li>
          <li><Github size={18} aria-hidden="true" /><ExternalLink href={social.github} icon={false}>github.com/ritikpandeya</ExternalLink></li>
        </ul>
      </div>
    </section>
  )
}
