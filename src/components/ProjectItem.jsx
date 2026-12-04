import { Github, Globe } from 'lucide-react'
import ExternalLink from './ExternalLink.jsx'
import useReveal from '../hooks/useReveal.js'

function Links({ project }) {
  return (
    <div className="project__links">
      <ExternalLink href={project.github} className="btn btn--solid btn--sm" icon={false} aria-label={`View ${project.name} on GitHub`}>
        <Github size={16} aria-hidden="true" /> View on GitHub
      </ExternalLink>
      {project.live && (
        <ExternalLink href={project.live} className="btn btn--ghost btn--sm" icon={false} aria-label={`Open ${project.name} live website`}>
          <Globe size={16} aria-hidden="true" /> Live website
        </ExternalLink>
      )}
    </div>
  )
}

export default function ProjectItem({ project }) {
  const ref = useReveal()

  if (project.featured) {
    return (
      <article ref={ref} className="project project--featured">
        <div className="project__head">
          <span className="badge">{project.badge}</span>
          <h3>{project.name}</h3>
        </div>
        <div className="project__body">
          <div>
            <p className="project__desc">{project.description}</p>
            <ul className="tags" aria-label="Technology stack">
              {project.stack.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <Links project={project} />
          </div>
          <div>
            <p className="project__label">Key features</p>
            <ul className="features" aria-label="Key features">
              {project.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article ref={ref} className="project project--row">
      <h3>{project.name}</h3>
      <div>
        <p className="project__desc">{project.description}</p>
        <ul className="features features--cols" aria-label="Key features">
          {project.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <p className="project__stack"><span className="visually-hidden">Technology stack: </span>{project.stack.join(' / ')}</p>
        <Links project={project} />
      </div>
    </article>
  )
}
