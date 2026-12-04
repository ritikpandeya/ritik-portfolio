import { certifications } from '../data/portfolio.js'
import ExternalLink from '../components/ExternalLink.jsx'
import useReveal from '../hooks/useReveal.js'

export default function CertificationsSection() {
  const ref = useReveal()
  return (
    <section className="section" id="certifications" aria-labelledby="cert-title">
      <div className="container">
        <h2 id="cert-title" className="section__title section__title--wide">Certifications &amp; Learning</h2>
        <ul ref={ref} className="certs">
          {certifications.map((c) => (
            <li className="cert" key={c.title}>
              <div>
                <p className="cert__issuer">{c.issuer}</p>
                <h3>{c.title}</h3>
              </div>
              <ul className="cert__meta">{c.meta.map((m) => <li key={m}>{m}</li>)}</ul>
              <ExternalLink href={c.link.href} aria-label={`${c.link.label}: ${c.title}`}>{c.link.label}</ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
