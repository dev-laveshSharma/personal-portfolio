import { useMemo, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import ProjectCard from '../components/ProjectCard'
import SEO from '../components/SEO'
import { projects } from '../data/projects'
import { personalInfo } from '../data/site'

const categories = ['All work', 'Operations', 'Product', 'Delivery']

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All work')
  const filteredProjects = useMemo(
    () => activeCategory === 'All work' ? projects : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  )

  return (
    <>
      <SEO title={`Selected Work — ${personalInfo.name}`} description="Self-initiated operations and product simulations exploring practical systems for creators, startups, product teams and agencies." />
      <section className="page-hero wrap" data-reveal>
        <span className="eyebrow">SELECTED WORK · 2025—26</span>
        <h1>Practical thinking,<br /><em>made visible.</em></h1>
        <p>These are self-initiated simulations—not commissioned client work. Each one starts with a realistic scenario and explores a more structured way forward.</p>
        <div className="page-hero-bottom"><span>FOUR INDEPENDENT EXPLORATIONS</span><ArrowDown size={16} /></div>
      </section>
      <section className="projects-list-section wrap">
        <div className="filter-bar" data-reveal aria-label="Filter projects by category">
          <span className="filter-label">FILTER BY</span>
          <div className="filter-options">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`filter-button${activeCategory === category ? ' is-selected' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}<span>{category === 'All work' ? projects.length : projects.filter((project) => project.category === category).length}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="project-grid project-grid-full" data-reveal>
          {filteredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
        {filteredProjects.length === 0 && <p className="empty-filter">No projects in this category yet.</p>}
        <p className="simulation-note"><span>NOTE</span> All projects shown are independent simulations created for learning and demonstration. They do not represent work implemented for real businesses.</p>
      </section>
    </>
  )
}

export default ProjectsPage
