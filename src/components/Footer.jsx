import { personal, social } from '../data/portfolio.js'
import ExternalLink from './ExternalLink.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          <strong>{personal.name}</strong> · {personal.footerTagline} © {new Date().getFullYear()}
        </p>
        <p className="footer__links">
          <ExternalLink href={social.github} icon={false}>GitHub</ExternalLink>
          <ExternalLink href={social.linkedin} icon={false}>LinkedIn</ExternalLink>
        </p>
      </div>
    </footer>
  )
}
