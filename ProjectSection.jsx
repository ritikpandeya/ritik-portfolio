import { projects } from '../data/portfolio.js'
import ProjectItem from '../components/ProjectItem.jsx'

export default function ProjectSection() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="section__title section__title--wide">Selected Projects</h2>
        <div className="projects">
          {projects.map((p) => <ProjectItem key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  )
}
