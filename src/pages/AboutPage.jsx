import { ArrowUpRight, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import SEO from '../components/SEO'
import { personalInfo } from '../data/site'
import laveshProfile from '../assets/lavesh-sharma-profile.png'

const curiosityAreas = [
  {
    number: 'A',
    title: 'How businesses work',
    text: 'The systems, people, decisions and small handoffs that make a business function.',
    visual: 'business',
  },
  {
    number: 'B',
    title: 'How products come to life',
    text: 'Ideas, user experiences and the journey from a real problem to a useful solution.',
    visual: 'product',
  },
  {
    number: 'C',
    title: 'What data can reveal',
    text: 'Patterns, trends and the stories hidden inside information waiting to be organised.',
    visual: 'data',
  },
  {
    number: 'D',
    title: 'What AI can actually do',
    text: 'Practical applications that support research, analysis and more thoughtful workflows.',
    visual: 'ai',
  },
]

const learningNotes = [
  { label: 'Currently exploring', text: 'How operations, data and product thinking connect in small teams.' },
  { label: 'Skills developing', text: 'Process mapping, reporting, documentation and structured problem-solving.' },
  { label: 'Questions I keep asking', text: 'What is the real problem, who owns the next action and what would make this repeatable?' },
  { label: 'Problems worth understanding', text: 'Unclear workflows, scattered information and handoffs that depend on memory.' },
  { label: 'Next experiments', text: 'Small self-initiated systems that turn an everyday business challenge into a practical framework.' },
]

const personalNotes = [
  {
    number: '01',
    question: 'What gets me genuinely curious?',
    answer: 'How a scattered set of people, tasks and information can become a clear system that helps everyone move with purpose.',
  },
  {
    number: '02',
    question: 'How do I approach something I don’t understand?',
    answer: 'Start by asking simple questions, separate what is known from what is assumed, and look for the next concrete way to test the idea.',
  },
  {
    number: '03',
    question: 'What kind of environment brings out my best work?',
    answer: 'One where ownership is clear, feedback is direct and people are comfortable admitting what they are still learning.',
  },
  {
    number: '04',
    question: 'What am I trying to learn right now?',
    answer: 'How to turn business context into organised work: clear priorities, useful documentation and decisions supported by relevant information.',
  },
  {
    number: '05',
    question: 'What kind of problems would I love to work on?',
    answer: 'Problems involving everyday operations, scattered workflows, useful analysis or the gap between a promising idea and reliable execution.',
  },
  {
    number: '06',
    question: 'What do I value when working with other people?',
    answer: 'Context, clear communication, mutual respect and follow-through. I prefer a useful answer and an honest update over unnecessary certainty.',
  },
]

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0)
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return <div className="story-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
}

function IntroductionVideo() {
  return (
    <section className="story-video" aria-labelledby="video-title" data-reveal>
      <div className="story-video-copy">
        <span className="eyebrow">A QUICK INTRODUCTION</span>
        <h2 id="video-title">A quick introduction, <em>minus the formalities.</em></h2>
        <p>An introduction is better when it feels like a conversation.</p>
      </div>
      <div className="story-video-frame" role="img" aria-label="Introduction video placeholder">
        <div className="story-video-grid" aria-hidden="true" />
        <span className="story-video-mark" aria-hidden="true">LS / <i>01</i></span>
        <div className="story-video-message" aria-hidden="true">
          <span>THE PERSON</span>
          <strong>behind the<br />process.</strong>
        </div>
        <button type="button" className="story-play" disabled aria-label="Introduction video coming soon">
          <Play size={18} fill="currentColor" />
        </button>
        <span className="story-video-status">VIDEO PLACEHOLDER · COMING SOON</span>
      </div>
      <span className="story-video-caption">16:9 · CAPTIONS / TRANSCRIPT TO BE ADDED</span>
    </section>
  )
}

function CuriosityCollage() {
  return (
    <div className="curiosity-canvas" aria-label="A visual collage of the subjects that interest Lavesh">
      <div className="collage-sheet collage-sheet-main">
        <span>WORKFLOW / 01</span>
        <div className="collage-flow"><i /><b>IDEA</b><i /><b>ACTION</b><i /><b>OUTCOME</b></div>
      </div>
      <div className="collage-sheet collage-sheet-data">
        <span>DATA NOTE</span>
        <div className="collage-bars"><i /><i /><i /><i /><i /></div>
      </div>
      <div className="collage-sheet collage-sheet-product">
        <span>PRODUCT THOUGHT</span>
        <div className="collage-frame"><i /><i /><i /></div>
      </div>
      <div className="collage-note collage-note-ai"><span>ASK</span><b>Will this make the work easier?</b></div>
      <div className="collage-note collage-note-idea"><span>UNSORTED IDEA</span><b>Not everything needs a system.<br />But recurring work usually does.</b></div>
      <div className="collage-thread" aria-hidden="true">
        <i /><i /><i />
      </div>
    </div>
  )
}

function AboutPage() {
  return (
    <>
      <SEO
        title={`About — ${personalInfo.name}`}
        description="Meet Lavesh Sharma, an early-career IT graduate exploring business operations, product thinking, data and practical AI."
      />
      <ScrollProgress />

        {/* 01 — INTRODUCTION */}
        <section className="story-hero wrap" id="intro" data-reveal>
          <div className="story-section-index"><span>PROFILE / 01</span><span>LAVESH SHARMA · INDIA</span></div>
          <div className="story-hero-orbit" aria-hidden="true"><span /><i /></div>
          <h1>Somewhere between <em>spreadsheets,</em><br />strategy <em>&amp; AI.</em></h1>
          <div className="story-hero-bottom">
            <p>I’m an IT graduate who somehow got curious about everything happening beyond the code. I think about how businesses work, how ideas become products and how people turn chaos into something more useful.</p>
            <a className="story-scroll-cue" href="#about-person" aria-label="Scroll to read about Lavesh"><span />SCROLL TO LOOK AROUND</a>
            <div className="story-metadata"><span>EDUCATION</span><b>B.Tech in Information Technology</b><span>NOW</span><b>Early-career exploration</b></div>
          </div>
        </section>

        {/* 02 — PERSON */}
        <section className="story-person wrap" id="about-person" data-reveal>
          <div className="story-person-heading">
            <span className="eyebrow">02 / THE PERSON BEHIND THE SCREEN</span>
            <h2>Not quite a straight line.<br /><em>And that’s the interesting part.</em></h2>
          </div>
          <div className="story-person-grid">
            <div className="story-portrait">
              <img
                src={laveshProfile}
                alt="Portrait of Lavesh Sharma"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="story-person-copy">
              <p>After around 8–9 months of professional exposure in IT, I became more interested in what happens around technology: how teams understand a need, organise work and decide what should happen next.</p>
              <p>I’m learning to look at businesses with equal parts curiosity and structure—paying attention to workflows, information, data and the people responsible for moving things forward.</p>
              <div className="story-signoff"><span>LR / 01</span><b>still learning, honestly.</b></div>
            </div>
          </div>
        </section>

        <div className="wrap"><IntroductionVideo /></div>

        {/* 03 — COLLAGE */}
        <section className="story-tabs wrap" id="thinking" data-reveal>
          <div className="story-tabs-heading">
            <span className="eyebrow">03 / A FEW TOO MANY TABS OPEN</span>
            <h2>I tend to have a few too many tabs open. <em>Mentally, too.</em></h2>
          </div>
          <CuriosityCollage />
        </section>

        {/* 04 — CURIOSITIES */}
        <section className="story-curiosities" id="curiosities" data-reveal>
          <div className="wrap">
            <div className="story-curiosity-heading">
              <span className="eyebrow">04 / THINGS THAT CATCH MY ATTENTION</span>
              <h2>The interesting stuff happens <em>between the dots.</em></h2>
            </div>
            <div className="curiosity-editorial-list">
              {curiosityAreas.map((area) => (
                <article className={`curiosity-editorial-row visual-${area.visual}`} key={area.number}>
                  <div className="curiosity-editorial-copy">
                    <span className="curiosity-letter">{area.number}</span>
                    <h3>{area.title}</h3>
                    <p>{area.text}</p>
                  </div>
                  <div className="curiosity-mini-visual" aria-hidden="true">
                    {area.visual === 'business' && <><i /><b>INPUT</b><i /><b>WORK</b><i /><b>OUTPUT</b></>}
                    {area.visual === 'product' && <><span /><span /><span /><b /></>}
                    {area.visual === 'data' && <><i /><i /><i /><i /><b /></>}
                    {area.visual === 'ai' && <><span>RAW</span><i /><span>PATTERN</span><i /><span>CHOICE</span></>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 — AI */}
        <section className="story-ai wrap" id="obsession" data-reveal>
          <div className="story-ai-heading">
            <span className="eyebrow">05 / MAKING AI USEFUL</span>
            <h2>Less AI hype. <em>More useful applications.</em></h2>
          </div>
          <div className="story-ai-grid">
            <div className="story-ai-copy">
              <p>I’m interested in applying AI to practical problems—not simply using it to make more content. It can help organise a first pass, surface patterns and support a draft, but human context and judgement remain responsible for the result.</p>
              <ul>
                <li>Research and information organisation</li>
                <li>Spreadsheet analysis and reporting assistance</li>
                <li>Documentation, summarisation and workflow support</li>
              </ul>
              <blockquote>AI can assist the work. It cannot carry the responsibility for it.</blockquote>
            </div>
            <div className="story-flow-visual" aria-label="Information flow from raw information to decisions">
              {['RAW INFORMATION', 'PATTERNS', 'INSIGHTS', 'DECISIONS'].map((step, index) => (
                <div className="story-flow-step" key={step} style={{ '--step': index }}>
                  <span>0{index + 1}</span><b>{step}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 — LEARNING JOURNAL */}
        <section className="story-journal" id="journal" data-reveal>
          <div className="wrap">
            <div className="story-journal-heading">
              <span className="eyebrow">06 / CURRENTLY FIGURING THINGS OUT</span>
              <h2>Less pretending to know it all.<br /><em>More figuring things out.</em></h2>
              <p>This is not a list of completed achievements. It is a working view of what I am exploring and what I want to understand better.</p>
            </div>
            <div className="learning-notes">
              {learningNotes.map((note, index) => (
                <article className="learning-note" key={note.label}>
                  <span>0{index + 1}</span>
                  <h3>{note.label}</h3>
                  <p>{note.text}</p>
                  <i aria-hidden="true">↗</i>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 07 — HUMAN NOTES */}
        <section className="story-human wrap" id="human-notes" data-reveal>
          <div className="story-human-heading">
            <span className="eyebrow">07 / THINGS YOU WOULDN’T GET FROM MY RESUME</span>
            <h2>A few tabs open <em>in my head.</em></h2>
            <p>Short answers to the context that usually sits outside a credential.</p>
          </div>
          <div className="human-note-list">
            {personalNotes.map((note) => (
              <details className="human-note" key={note.number}>
                <summary><span>{note.number}</span><b>{note.question}</b><i aria-hidden="true" /></summary>
                <div><p>{note.answer}</p></div>
              </details>
            ))}
          </div>
        </section>

        {/* 08 — CLOSING */}
        <section className="story-closing" id="contact" data-reveal>
          <div className="wrap">
            <span className="eyebrow">08 / ANYWAY</span>
            <h2>Enough about me.<br /><em>What are you building?</em></h2>
            <p>I’m always interested in meeting people who are building interesting things, solving meaningful problems or simply thinking differently.</p>
            <div className="story-closing-actions">
              <a className="story-conversation" href={`mailto:${personalInfo.email}`}>Start a conversation <ArrowUpRight size={17} /></a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
              <button type="button" disabled aria-label="Resume link coming soon">Resume · coming soon</button>
            </div>
          </div>
        </section>
    </>
  )
}

export default AboutPage
