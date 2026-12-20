import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CircleHelp, Compass, Layers3, Lightbulb, ListChecks, Wrench } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ProjectArtwork from '../components/ProjectArtwork'
import SEO from '../components/SEO'
import { projects } from '../data/projects'
import { personalInfo } from '../data/site'

const sectionIcons = [CircleHelp, Compass, ListChecks, Lightbulb]

function CaseStudyPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <Navigate to="/not-found" replace />
  const projectIndex = projects.indexOf(project)
  const nextProject = projects[(projectIndex + 1) % projects.length]

  const detailSections = [
    { title: 'Business scenario', body: project.scenario, icon: sectionIcons[0] },
    { title: 'Problem identification', body: project.problem, icon: sectionIcons[1] },
    { title: 'Objectives', list: project.objectives, icon: sectionIcons[2] },
    { title: 'My approach', list: project.approach, icon: sectionIcons[3] },
  ]

  return (
    <>
      <SEO title={`${project.shortTitle} — Case Study | ${personalInfo.name}`} description={`${project.description} A self-initiated simulation and proposed approach.`} />
      <article className="case-study">
        <header className="case-hero wrap" data-reveal>
          <Link className="back-link" to="/projects"><ArrowLeft size={15} /> All projects</Link>
          <div className="case-hero-meta"><span>{project.number} / 04</span><span>{project.category}</span><span className="simulation-badge">{project.type}</span></div>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <div className="case-art image-reveal" data-reveal><ProjectArtwork variant={project.visual} /></div>
          <div className="case-summary">
            <div><span>PROJECT TYPE</span><b>Independent simulation</b></div>
            <div><span>FOCUS</span><b>{project.category} &amp; systems thinking</b></div>
            <div><span>INTENT</span><b>Explore a practical, repeatable approach</b></div>
          </div>
        </header>

        <div className="case-body wrap">
          <aside className="case-sidebar"><span>IN THIS STUDY</span>{['Overview', 'Business scenario', 'Problem identification', 'Objectives', 'My approach', 'Proposed solution', 'Process workflow', 'Deliverables', 'Tools used', 'Learnings & reflection'].map((item, index) => <button className="case-sidebar-link" type="button" onClick={() => document.getElementById(`case-section-${index}`)?.scrollIntoView()} key={item}>{String(index + 1).padStart(2, '0')} <span>{item}</span></button>)}</aside>
          <div className="case-content">
            <section className="case-section case-overview" id="case-section-0">
              <span className="eyebrow">01 — PROJECT OVERVIEW</span>
              <h2>A small system for a clearer way of working.</h2>
              <p>{project.description} This concept is a learning exercise: the scenario and solution are hypothetical, and no real business implementation or results are claimed.</p>
            </section>

            {detailSections.map((section, index) => {
              const Icon = section.icon
              return (
                <section className="case-section" id={`case-section-${index + 1}`} key={section.title}>
                  <div className="case-section-label"><Icon size={16} /><span>0{index + 2} — {section.title.toUpperCase()}</span></div>
                  {section.body && <p>{section.body}</p>}
                  {section.list && <ul className="case-check-list">{section.list.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>}
                </section>
              )
            })}

            <section className="case-section solution-section" id="case-section-5">
              <div className="case-section-label"><Layers3 size={16} /><span>06 — PROPOSED SOLUTION</span></div>
              <h2>One considered next step, not a pile of tools.</h2>
              <p>{project.solution} Everything described here is a proposal for the hypothetical scenario, not a live implementation.</p>
              <div className="solution-card">
                <div className="solution-card-head"><span>PROPOSED SYSTEM</span><span>CONCEPT / 01</span></div>
                <div className="solution-flow">
                  {project.workflow.map((step, index) => <div className="solution-flow-step" key={step}><span>{String(index + 1).padStart(2, '0')}</span><b>{step}</b>{index < project.workflow.length - 1 && <ArrowRight size={14} />}</div>)}
                </div>
                <div className="solution-card-foot"><span>DESIGNED TO MAKE WORK VISIBLE</span><span>REVIEW · ADAPT · REPEAT</span></div>
              </div>
            </section>

            <section className="case-section" id="case-section-6">
              <div className="case-section-label"><ArrowRight size={16} /><span>07 — PROCESS WORKFLOW</span></div>
              <h2>From the first signal to a considered next move.</h2>
              <div className="workflow-table">
                <div className="workflow-table-head"><span>STEP</span><span>WHAT HAPPENS</span><span>MADE VISIBLE</span></div>
                {project.workflow.map((step, index) => <div className="workflow-row" key={step}><span className="workflow-count">0{index + 1}</span><b>{step}</b><span>{['Purpose and owner', 'Next action', 'Status or decision', 'Timing and dependencies', 'Learning to carry forward'][index]}</span></div>)}
              </div>
            </section>

            <section className="case-section" id="case-section-7">
              <div className="case-section-label"><ListChecks size={16} /><span>08 — DELIVERABLES</span></div>
              <div className="deliverables-grid">{project.deliverables.map((item, index) => <div className="deliverable" key={item}><span>0{index + 1}</span><b>{item}</b><ArrowUpRight size={15} /></div>)}</div>
            </section>

            <section className="case-section tools-section" id="case-section-8">
              <div className="case-section-label"><Wrench size={15} /><span>09 — TOOLS & METHODS</span></div>
              <div className="tool-tags">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
              <p className="tools-disclaimer">Tools are indicative of a proposed workflow. This simulation does not imply access to or use within a real organisation.</p>
            </section>

            <section className="case-section reflection-section" id="case-section-9">
              <div className="case-section-label"><Lightbulb size={16} /><span>10 — LEARNINGS & REFLECTION</span></div>
              <blockquote>“{project.learnings}”</blockquote>
              <span className="reflection-credit">A NOTE FROM THE PROCESS</span>
            </section>
          </div>
        </div>
        <section className="next-project wrap"><span>UP NEXT · {nextProject.number}</span><Link to={`/projects/${nextProject.slug}`}><span>{nextProject.title}</span><ArrowUpRight size={18} /></Link></section>
      </article>
    </>
  )
}

export default CaseStudyPage
