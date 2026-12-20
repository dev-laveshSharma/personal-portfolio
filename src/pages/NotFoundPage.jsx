import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { personalInfo } from '../data/site'

function NotFoundPage() {
  return (
    <section className="not-found wrap">
      <SEO title={`Page not found — ${personalInfo.name}`} description="The page you are looking for could not be found." />
      <span className="eyebrow">404 · A SMALL DETOUR</span>
      <h1>This page<br /><em>isn't in the plan.</em></h1>
      <p>The link may have moved. Let’s get you back to a useful starting point.</p>
      <Link className="button button-dark" to="/"><ArrowLeft size={15} /> Back to home</Link>
    </section>
  )
}

export default NotFoundPage
