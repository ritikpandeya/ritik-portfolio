import { skills } from '../data/portfolio.js'
import useReveal from '../hooks/useReveal.js'

export default function SkillsSection() {
  const ref = useReveal()
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="section__title section__title--wide">Technical Skills</h2>
        <div ref={ref} className="skills">
          {skills.map((group) => (
            <div className="skills__group" key={group.category}>
              <h3>{group.category}</h3>
              <ul>{group.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
