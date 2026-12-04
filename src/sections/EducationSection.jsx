import { education } from '../data/portfolio.js'
import useReveal from '../hooks/useReveal.js'

export default function EducationSection() {
  const ref = useReveal()
  return (
    <section className="section" id="education" aria-labelledby="edu-title">
      <div ref={ref} className="container split">
        <h2 id="edu-title" className="section__title">Education</h2>
        <div className="edu">
          <p className="edu__period">{education.period}</p>
          <h3>{education.school}</h3>
          <p>{education.degree}</p>
          <p>{education.specialisation}</p>
          <h4>Relevant coursework</h4>
          <ul className="edu__courses">{education.coursework.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
