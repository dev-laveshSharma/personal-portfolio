import { ArrowDown, ArrowRight, ArrowUpRight, Check, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import SEO from '../components/SEO'
import { capabilities, projects, thinkingSteps } from '../data/projects'
import { personalInfo } from '../data/site'

function HomePage() {
  return (
    <>
      <SEO title={`${personalInfo.name} — Operations & Product`} description="An aspiring Operations & Product professional exploring better workflows, thoughtful coordination and practical systems for teams." />
      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="availability" data-reveal><span /> OPEN TO OPERATIONS & PRODUCT OPPORTUNITIES</div>
          <h1 data-reveal>Bringing structure to <em>ideas, people</em> and execution.</h1>
          <p className="hero-lede" data-reveal>I explore how businesses operate, identify opportunities to improve processes and build practical systems that help teams work better.</p>
          <div className="hero-actions" data-reveal>
            <Link className="button button-dark" to="/projects">Explore my work <ArrowRight size={16} /></Link>
            <Link className="button button-text" to="/#contact">Get in touch <ArrowUpRight size={16} /></Link>
          </div>
          <div className="hero-footnote"><span>BASED IN INDIA</span><span>INTERESTED IN HOW WORK WORKS</span></div>
        </div>
        <div className="hero-visual" data-reveal>
          <div className="hero-visual-label"><span>AN OPERATING NOTE</span><span>NO. 001</span></div>
          <div className="hero-note">
            <span className="note-kicker">GOOD WORK NEEDS</span>
            <span className="note-line">A little more</span>
            <span className="note-script">clarity.</span>
            <div className="note-divider" />
            <div className="note-bottom"><span>From first thought<br />to finished work.</span><ArrowDown size={16} /></div>
          </div>
          <div className="hero-aside"><span>STRUCTURE ISN'T THE OPPOSITE OF CREATIVITY.</span><i>01 / 04</i></div>
          <div className="hero-stamp">O<br /><span>&</span><br />P</div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="wrap intro-strip-inner">
          <span className="eyebrow">A PRACTICAL POINT OF VIEW</span>
          <p data-reveal>Clearer workflows. Better handoffs.<br /><em>More room for meaningful work.</em></p>
          <span className="intro-index">OPERATIONS<br />× PRODUCT</span>
        </div>
      </section>

      <section className="section wrap" id="capabilities">
        <SectionHeading eyebrow="WHERE I’M FOCUSED" title="Making the work around the work, work better." description="Areas I’m building capability in through practical exercises, independent projects and continued learning." />
        <div className="capability-grid" data-reveal>
          {capabilities.map((capability) => (
            <article className="capability-card" key={capability.number}>
              <span className="capability-number">{capability.number}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <ul>{capability.items.map((item) => <li key={item}><Check size={13} />{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-preview">
        <div className="wrap">
          <div className="section-topline">
            <SectionHeading eyebrow="SELECTED EXPLORATIONS" title="Ideas, made more operational." description="Each project is a self-initiated simulation: a way to think through a realistic business scenario and make a proposed approach tangible." />
            <Link className="text-link view-all" to="/projects">View all projects <ArrowUpRight size={16} /></Link>
          </div>
          <div className="project-grid" data-reveal>
            {projects.slice(0, 2).map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>

      <section className="section wrap approach-section" id="approach">
        <div className="approach-intro" data-reveal>
          <span className="eyebrow">HOW I THINK</span>
          <h2>Make the problem clearer. Then make progress visible.</h2>
          <p>I like to understand the context before reaching for a tool. From there, I look for the smallest useful structure that helps people move forward with confidence.</p>
          <Link className="text-link" to="/about">A little more about me <ArrowUpRight size={15} /></Link>
        </div>
        <div className="approach-flow" data-reveal>
          {thinkingSteps.map((step, index) => (
            <div className="flow-step" key={step}><span className="flow-index">0{index + 1}</span><span className="flow-label">{step}</span>{index < thinkingSteps.length - 1 && <ArrowRight className="flow-arrow" size={16} />}</div>
          ))}
        </div>
        <div className="approach-notes">
          <span><Check size={14} /> Understand the problem before proposing solutions</span>
          <span><Check size={14} /> Establish clear ownership and next steps</span>
          <span><Check size={14} /> Track progress, learn and continuously improve</span>
        </div>
      </section>

      <section className="about-teaser">
        <div className="wrap about-teaser-inner">
          <div className="portrait-placeholder image-reveal" data-reveal aria-label="Placeholder for a professional photograph">
            <div className="portrait-shape"><span /></div>
            <span className="portrait-caption">YOUR PHOTO<br />GOES HERE</span>
            <span className="portrait-number">FIG. 01</span>
          </div>
          <div className="about-teaser-copy" data-reveal>
            <span className="eyebrow">A LITTLE CONTEXT</span>
            <h2>Technically trained.<br /><em>Curious about the bigger picture.</em></h2>
            <p>With a B.Tech in Information Technology and around 8–9 months of experience in the IT industry, I’m exploring how technology, people and processes come together to make a business work.</p>
            <p>I’m now building practical projects as I transition toward operations and product-related responsibilities—with a learner’s mindset and a preference for honest, useful systems.</p>
            <Link className="text-link" to="/about">More about my path <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="contact-banner wrap" id="contact" data-reveal>
        <div className="contact-banner-top"><span>HAVE A QUESTION OR A PROCESS TO UNTANGLE?</span><MoveUpRight size={18} /></div>
        <div className="contact-banner-main">
          <h2>Let’s make the<br /><em>next step clearer.</em></h2>
          <a className="contact-email" href={`mailto:${personalInfo.email}`}>{personalInfo.email}<ArrowUpRight size={18} /></a>
        </div>
        <div className="contact-banner-foot">
          <span>OPEN TO THOUGHTFUL CONVERSATIONS</span>
          <div className="contact-socials">
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">LinkedIn <ArrowUpRight size={11} /></a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">GitHub <ArrowUpRight size={11} /></a>
            <a href={personalInfo.instagram} target="_blank" rel="noreferrer" aria-label="Instagram profile">Instagram <ArrowUpRight size={11} /></a>
          </div>
          <span>OPERATIONS · PRODUCT · PROJECTS</span>
        </div>
      </section>
    </>
  )
}

export default HomePage
