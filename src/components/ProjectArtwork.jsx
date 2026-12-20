import { ArrowUpRight, Check, Circle, Clock3, Layers3, MessageSquareText } from 'lucide-react'

function ProjectArtwork({ variant, compact = false }) {
  return (
    <div className={`project-art art-${variant}${compact ? ' art-compact' : ''}`} aria-hidden="true">
      {variant === 'creator' && (
        <div className="art-window creator-window">
          <div className="window-top"><span /><span /><span /><i>Editorial calendar</i></div>
          <div className="creator-date"><b>September</b><span>Week 03 <ArrowUpRight size={13} /></span></div>
          <div className="creator-columns">
            <div className="creator-col"><small>IN PROGRESS</small><div className="creator-card card-lilac"><b>Behind the process</b><span>Short video · Draft</span></div><div className="creator-card card-sand"><b>Studio notes #08</b><span>Newsletter · Outline</span></div></div>
            <div className="creator-col"><small>UP NEXT</small><div className="creator-card card-blue"><b>Making space for deep work</b><span>Carousel · Thu 19</span></div><div className="creator-card card-pink"><b>Partner feature</b><span>Review · Fri 20</span></div></div>
          </div>
        </div>
      )}
      {variant === 'startup' && (
        <div className="art-window startup-window">
          <div className="window-top"><span /><span /><span /><i>Weekly operating rhythm</i></div>
          <div className="startup-heading"><div><small>MONDAY · TEAM PRIORITIES</small><b>A clear week starts here.</b></div><div className="avatar-stack"><span>AM</span><span>SK</span><span>+1</span></div></div>
          <div className="priority-row"><span className="priority-dot navy" /><div><b>Customer onboarding review</b><small>Product · Anika</small></div><span className="priority-tag">THIS WEEK</span></div>
          <div className="priority-row"><span className="priority-dot orange" /><div><b>Decide first support workflow</b><small>Operations · Sam</small></div><span className="priority-tag muted">BLOCKED</span></div>
          <div className="priority-row"><span className="priority-dot green" /><div><b>Share Friday product notes</b><small>Team · Kiran</small></div><span className="priority-tag">FRIDAY</span></div>
          <div className="startup-foot"><span><Circle size={12} /> 3 priorities</span><span>Weekly review · 25 min</span></div>
        </div>
      )}
      {variant === 'product' && (
        <div className="art-window product-window">
          <div className="window-top"><span /><span /><span /><i>Discovery snapshot</i></div>
          <div className="discovery-title"><small>OPPORTUNITY MAP · BOOKING EXPERIENCE</small><b>Where should we learn first?</b></div>
          <div className="matrix">
            <span className="axis axis-y">USER VALUE</span><span className="axis axis-x">CONFIDENCE →</span>
            <div className="matrix-cell"><div className="opportunity op-a"><b>Finding a time</b><span>Validate first</span></div><div className="opportunity op-b"><b>Team access</b><span>Explore next</span></div><div className="opportunity op-c"><b>Smart reminders</b><span>Need evidence</span></div></div>
          </div>
        </div>
      )}
      {variant === 'agency' && (
        <div className="art-window agency-window">
          <div className="window-top"><span /><span /><span /><i>Project delivery</i></div>
          <div className="agency-project-head"><div><small>PROJECT 04 · CLIENT WEBSITE</small><b>Northline Studio</b></div><span className="agency-status"><span /> On track</span></div>
          <div className="agency-progress"><span style={{ width: '63%' }} /></div>
          <div className="agency-stages">
            <div className="stage done"><span><Check size={12} /></span><small>Kickoff</small></div>
            <div className="stage done"><span><Check size={12} /></span><small>Planning</small></div>
            <div className="stage active"><span><Layers3 size={12} /></span><small>Design review</small></div>
            <div className="stage"><span><ArrowUpRight size={12} /></span><small>Handover</small></div>
          </div>
          <div className="agency-note"><MessageSquareText size={14} /><span><b>Waiting on client</b><small>Homepage feedback · Due Thursday</small></span><Clock3 size={14} /></div>
        </div>
      )}
    </div>
  )
}

export default ProjectArtwork
