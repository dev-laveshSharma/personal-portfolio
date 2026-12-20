import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectArtwork from './ProjectArtwork'

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <Link to={`/projects/${project.slug}`} className="project-art-link" aria-label={`View case study: ${project.title}`}>
        <ProjectArtwork variant={project.visual} />
        <span className="project-number">{project.number}</span>
      </Link>
      <div className="project-card-copy">
        <div className="project-card-meta"><span>{project.category}</span><span>{project.type}</span></div>
        <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.description}</p>
        <Link className="text-link" to={`/projects/${project.slug}`}>View case study <ArrowUpRight size={15} /></Link>
      </div>
    </article>
  )
}

export default ProjectCard
