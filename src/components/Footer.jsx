import { ArrowUpRight, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { personalInfo } from '../data/site'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Link className="wordmark footer-brand" to="/">
          <span className="wordmark-mark">L</span>
          <span>{personalInfo.name}</span>
        </Link>
        <p>Thoughtful systems. Clearer work.</p>
        <a href={`mailto:${personalInfo.email}`}>
          Say hello <MoveUpRight size={14} />
        </a>
        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <MoveUpRight size={14} />
        </a>
        <span className="copyright">© {currentYear} {personalInfo.name}</span>
        <Link className="back-top" to="/#intro" aria-label="Back to top"><ArrowUpRight size={17} /></Link>
      </div>
    </footer>
  )
}

export default Footer
