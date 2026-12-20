import { ArrowLeft, ArrowUpRight, Check, ChevronRight, FileSpreadsheet, Layers3, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

const processStages = [
  { number: '01', title: 'Content idea', copy: 'Capture and qualify the opportunity.' },
  { number: '02', title: 'Script development', copy: 'Define the angle, structure and core message.' },
  { number: '03', title: 'Editing', copy: 'Turn the drafted piece into publishable work.' },
  { number: '04', title: 'Review', copy: 'Check quality, accuracy and brand alignment.' },
  { number: '05', title: 'Approval', copy: 'Confirm the final version and owner.' },
  { number: '06', title: 'Publishing', copy: 'Schedule, publish and record the release.' },
  { number: '07', title: 'Performance analysis', copy: 'Review signals and carry lessons forward.' },
]

const workbookComponents = [
  { number: '01', name: 'Start Here', description: 'Instructions and usage guidance for navigating the workbook.' },
  { number: '02', name: 'Dashboard', description: 'A focused overview of operational activity and current priorities.' },
  { number: '03', name: 'Content Pipeline', description: 'Tracks content from initial idea through publication.' },
  { number: '04', name: 'Weekly Calendar', description: 'Provides visibility into scheduled content and key deadlines.' },
  { number: '05', name: 'Tasks & Ownership', description: 'Organises tasks, responsible people and next actions.' },
  { number: '06', name: 'Publishing Checklist', description: 'Supports a consistent publishing preparation process.' },
  { number: '07', name: 'Performance Tracker', description: 'Records content performance data for review and learning.' },
]

const aiApplications = [
  {
    number: '01',
    title: 'Meeting notes → action items',
    problem: 'Long notes can leave ownership and next actions unclear.',
    assist: 'ChatGPT or Claude can structure the notes into decisions, tasks, owners and due dates.',
    output: 'A review-ready action list.',
  },
  {
    number: '02',
    title: 'Performance data → weekly summary',
    problem: 'A tracker can hold useful information but require repeated interpretation.',
    assist: 'AI can draft a starting summary from clearly prepared sample or recorded metrics.',
    output: 'A concise weekly learning summary for human review.',
  },
  {
    number: '03',
    title: 'Processes → documentation',
    problem: 'Repeatable operating knowledge can remain unstructured or undocumented.',
    assist: 'AI can draft an initial SOP or checklist from a supplied process description.',
    output: 'A first-pass document that still needs validation.',
  },
]

function WorkbookMockup({ compact = false }) {
  return (
    <div className={`creator-workbook-mockup${compact ? ' compact' : ''}`} aria-label="Creator operations workbook preview">
      <div className="workbook-toolbar">
        <div className="workbook-dots"><span /><span /><span /></div>
        <span>creator_operations.xlsx</span>
        <span>68%</span>
      </div>
      <div className="workbook-tabs">
        {['START HERE', 'DASHBOARD', 'PIPELINE', 'CALENDAR', 'TASKS', 'CHECKLIST', 'PERFORMANCE'].map((tab, index) => <span className={index === 1 ? 'active' : ''} key={tab}>{tab}</span>)}
      </div>
      <div className="workbook-sheet">
        <div className="sheet-heading"><div><span>CREATOR OPERATIONS</span><b>Weekly operating view</b></div><span className="sheet-period">WEEK 03 / 2026</span></div>
        <div className="sheet-kpis">
          <div><span>In production</span><b>08</b><small>active pieces</small></div>
          <div><span>Review due</span><b>03</b><small>next 7 days</small></div>
          <div><span>Scheduled</span><b>05</b><small>publishing dates</small></div>
        </div>
        <div className="sheet-content">
          <div className="sheet-chart">
            <div className="sheet-chart-head"><b>Content activity</b><span>THIS WEEK</span></div>
            <div className="sheet-bars">
              {[42, 70, 56, 88, 64].map((height, index) => <div key={height}><span style={{ height: `${height}%` }} /><small>{['M', 'T', 'W', 'T', 'F'][index]}</small></div>)}
            </div>
          </div>
          <div className="sheet-list">
            <b>Next actions</b>
            {['Approve reel script', 'Schedule newsletter', 'Review carousel copy'].map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p><Check size={12} /></div>)}
          </div>
        </div>
      </div>
    </div>
  )
}

function CreatorCaseStudyPage() {
  return (
    <>
      <SEO
        title="Creator Operations & Performance Management — Lavesh Sharma"
        description="A self-initiated case study exploring creator operations, workflow design, performance tracking and AI-assisted processes."
      />

      <article className="creator-case-study">
        <section className="creator-hero" id="project-overview">
          <div className="creator-container creator-hero-grid">
            <div className="creator-hero-copy">
              <Link className="creator-back" to="/"><ArrowLeft size={14} /> Back to profile</Link>
              <p className="creator-category">Operations Management / Workflow Design / Data Analysis / AI-Assisted Processes</p>
              <span className="creator-section-label">PROJECT OVERVIEW</span>
              <h1>CREATOR<br /><em>OPERATIONS</em></h1>
              <h2>Building structure behind the content.</h2>
              <p className="creator-description">A simulated creator business was struggling to keep its content workflow, team responsibilities, publishing activities and performance information organised. I designed a structured operations system to bring these activities together.</p>
              <div className="creator-badge"><span>Self-Initiated Project</span><i />Simulated Business Scenario</div>
            </div>
            <div className="creator-hero-visual">
              <span className="creator-visual-index">CASE STUDY / 01</span>
              <WorkbookMockup />
              <div className="creator-visual-caption"><span>Actual workbook structure</span><span>7 WORKBOOK COMPONENTS</span></div>
            </div>
          </div>
        </section>

        <section className="creator-section" id="challenge">
          <div className="creator-container">
            <div className="creator-section-heading"><span className="creator-section-label">THE CHALLENGE</span><span className="creator-section-number">02</span></div>
            <div className="creator-two-column challenge-grid">
              <div>
                <h2>More content. More moving parts. <em>Less visibility.</em></h2>
                <p>In the simulated scenario, the creator was managing more than one content stream while coordination happened across separate lists, calendars and conversations. The work was visible in fragments, but not as one connected operating picture.</p>
              </div>
              <div className="gap-visual">
                <span className="gap-title">THE CONTENT OPERATIONS GAP</span>
                <div className="gap-grid">
                  <div><span>IDEAS</span><b>Notes & drafts</b></div>
                  <ChevronRight size={18} />
                  <div><span>PRODUCTION</span><b>Tasks & owners</b></div>
                  <ChevronRight size={18} />
                  <div><span>PUBLISHING</span><b>Dates & checks</b></div>
                  <ChevronRight size={18} />
                  <div><span>LEARNING</span><b>Metrics & patterns</b></div>
                </div>
                <div className="gap-footer"><span>Information was available.</span><b>Operational context was disconnected.</b></div>
              </div>
            </div>
            <div className="challenge-list">
              {[
                'Content ideas are stored in different places.',
                'Writers and editors need clear task ownership.',
                'Deadlines and publishing schedules need better visibility.',
                'Review and approval processes lack consistency.',
                'Performance data needs a structured tracking method.',
                'Brand collaboration enquiries need a documented follow-up process.',
              ].map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p></div>)}
            </div>
          </div>
        </section>

        <section className="creator-section process-section" id="process">
          <div className="creator-container">
            <div className="creator-section-heading"><span className="creator-section-label">PROCESS ANALYSIS</span><span className="creator-section-number">03</span></div>
            <h2 className="creator-large-heading">Before improving the process, <em>understand how the work moves.</em></h2>
            <div className="process-flow">
              {processStages.map((stage, index) => (
                <div className="process-stage" key={stage.title}>
                  <span className="stage-number">{stage.number}</span>
                  <div className="stage-icon">{index === 0 ? <Sparkles size={18} /> : index === 6 ? <Layers3 size={18} /> : <span />}</div>
                  <h3>{stage.title}</h3>
                  <p>{stage.copy}</p>
                </div>
              ))}
            </div>
            <div className="process-insight"><span>THE OPERATIONAL PRINCIPLE</span><p>At every stage, the system should make <em>ownership</em>, the <em>next action</em> and the <em>current status</em> visible.</p></div>
          </div>
        </section>

        <section className="creator-section solution-section" id="solution">
          <div className="creator-container">
            <div className="creator-section-heading"><span className="creator-section-label">THE SOLUTION</span><span className="creator-section-number">04</span></div>
            <h2 className="creator-large-heading">One structured system to <em>organise the work.</em></h2>
            <div className="solution-feature">
              <div className="solution-feature-copy"><span>THE CENTRAL DELIVERABLE</span><h3>Creator Operations Workbook</h3><p>The workbook brings the recurring parts of the creator operation into one shared structure: where work stands, what happens next and which information needs review.</p><div className="solution-tool"><FileSpreadsheet size={17} /><b>Excel workbook</b><span>7 connected components</span></div></div>
              <WorkbookMockup />
            </div>
            <div className="workbook-components">
              {workbookComponents.map((component, index) => (
                <div className={`workbook-component component-${index % 2}`} key={component.name}><span className="component-number">{component.number}</span><div className="component-preview"><div className="mini-sheet"><span /><div><i /><i /><i /></div><b>{component.name}</b></div></div><div className="component-copy"><h3>{component.name}</h3><p>{component.description}</p></div></div>
              ))}
            </div>
          </div>
        </section>

        <section className="creator-section analytics-section" id="analysis">
          <div className="creator-container">
            <div className="creator-section-heading"><span className="creator-section-label">DATA ANALYSIS</span><span className="creator-section-number">05</span></div>
            <h2 className="creator-large-heading">Publishing is not the end of the process. <em>It's the beginning of learning.</em></h2>
            <div className="analytics-kpis">
              {[['Reach', '—'], ['Impressions', '—'], ['Engagement', '—'], ['Saves', '—']].map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b><small>TRACKABLE IN THE WORKBOOK</small></div>)}
            </div>
            <p className="sample-label">Illustrative sample data — not actual business results</p>
            <div className="analytics-grid">
              <div className="bar-chart-panel">
                <div className="chart-heading"><div><span>ILLUSTRATIVE COMPARISON</span><b>Performance by content piece</b></div><span>RELATIVE INDEX</span></div>
                <div className="bar-chart">
                  {[82, 68, 76, 54, 92, 61].map((height, index) => <div key={index}><span style={{ height: `${height}%` }} /><small>{`P${index + 1}`}</small></div>)}
                </div>
              </div>
              <div className="format-panel">
                <span>FORMAT VIEW</span>
                {[['Short video', 88], ['Carousel', 72], ['Single image', 58], ['Newsletter', 46]].map(([label, value]) => <div className="format-row" key={label}><div><b>{label}</b><span>{value}</span></div><i><span style={{ width: `${value}%` }} /></i></div>)}
                <small>Illustrative sample data — not actual business results</small>
              </div>
            </div>
            <div className="analysis-note"><span>HOW TO READ THE TRACKER</span><p>The goal is not to chase one metric. A structured view makes it easier to compare format, topic, timing and engagement signals, then identify where a closer review may be useful.</p></div>
          </div>
        </section>

        <section className="creator-section ai-section" id="ai-workflow">
          <div className="creator-container">
            <div className="creator-section-heading"><span className="creator-section-label">AI IN THE WORKFLOW</span><span className="creator-section-number">06</span></div>
            <h2 className="creator-large-heading">AI can make everyday operations <em>more structured.</em></h2>
            <div className="ai-applications">
              {aiApplications.map((application) => <article className="ai-application" key={application.number}><span className="ai-number">{application.number}</span><h3>{application.title}</h3><dl><div><dt>Original problem</dt><dd>{application.problem}</dd></div><div><dt>How AI assists</dt><dd>{application.assist}</dd></div><div><dt>Output produced</dt><dd>{application.output}</dd></div></dl></article>)}
            </div>
            <div className="ai-human-flow"><div><span>RAW INPUT</span><b>Notes / Data / Process</b></div><ChevronRight /><div><span>AI ASSIST</span><b>Draft / Organise / Summarise</b></div><ChevronRight /><div><span>HUMAN REVIEW</span><b>Validate / Decide / Use</b></div></div>
            <p className="ai-principle">AI assists the process. <em>Human judgement remains responsible for the decisions.</em></p>
          </div>
        </section>

        <section className="creator-section outputs-section" id="outputs">
          <div className="creator-container">
            <div className="creator-section-heading"><span className="creator-section-label">PROJECT OUTPUTS</span><span className="creator-section-number">07</span></div>
            <h2 className="creator-large-heading">A clearer framework for the work <em>behind the content.</em></h2>
            <div className="output-grid">
              <div className="output-feature"><WorkbookMockup compact /><span>CREATOR OPERATIONS WORKBOOK</span></div>
              <div className="output-list">
                {['Content pipeline', 'Weekly publishing calendar', 'Task ownership tracker', 'Publishing checklist', 'Performance tracking framework', 'Workflow documentation and case study'].map((item, index) => <div key={item}><span>0{index + 1}</span><b>{item}</b><ArrowUpRight size={14} /></div>)}
              </div>
            </div>
            <div className="output-intent"><span>INTENDED OPERATIONAL BENEFITS</span><p>Improved visibility · clearer ownership · more consistent tracking · repeatable follow-through</p></div>
          </div>
        </section>

        <section className="creator-section conclusion-section" id="conclusion">
          <div className="creator-container">
            <div className="creator-section-heading"><span className="creator-section-label">CONCLUSION</span><span className="creator-section-number">08</span></div>
            <div className="conclusion-grid"><h2>Good operations give creativity <em>room to grow.</em></h2><div><p>Structured workflows make it easier to understand what is happening, who is responsible and what should happen next. Ownership and visibility reduce avoidable uncertainty around the work.</p><p>Data creates a basis for questions rather than instant answers. Used consistently, it can support better review conversations and more considered decisions. AI can help organise repeatable tasks, while human judgement remains responsible for context and outcomes.</p><p>While designing this system, I learned to begin with the real lifecycle, separate one-off decisions from recurring work and keep the structure simple enough to maintain.</p></div></div>
          </div>
        </section>

        <section className="creator-related">
          <div className="creator-container">
            <div className="creator-section-heading"><span className="creator-section-label">EXPLORE MORE WORK</span><span className="creator-section-number">09</span></div>
            <h2>Explore more work</h2>
            <div className="related-grid">
              <div className="related-card current"><div className="related-preview creator-preview"><WorkbookMockup compact /></div><div><span>CURRENT PROJECT</span><h3>Creator Operations &amp; Performance Management</h3></div></div>
              <div className="related-card placeholder"><div className="related-preview startup-preview"><span>02</span><b>Founder &amp; Startup<br />Business Operations</b></div><div><span>COMING NEXT</span><h3>Founder &amp; Startup Business Operations</h3></div></div>
              <div className="related-card placeholder"><div className="related-preview ai-preview"><span>03</span><b>AI-Assisted Business<br />Analysis &amp; Improvement</b></div><div><span>COMING NEXT</span><h3>AI-Assisted Business Analysis &amp; Improvement</h3></div></div>
            </div>
          </div>
        </section>

        <footer className="creator-footer"><div className="creator-container"><Link to="/">Lavesh Sharma</Link><span>Creator Operations &amp; Performance Management</span><a href="#project-overview">Return to top <ArrowUpRight size={14} /></a></div></footer>
      </article>
    </>
  )
}

export default CreatorCaseStudyPage
