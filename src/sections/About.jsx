import { about } from '../data/portfolio.js'
import useReveal from '../hooks/useReveal.js'

export default function About() {
  const ref = useReveal()
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div ref={ref} className="container split">
        <h2 id="about-title" className="section__title">{about.heading}</h2>
        <div className="prose">
          {about.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <p className="note">{about.looking}</p>
        </div>
      </div>
    </section>
  )
}
