import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { personalInfo } from '../data/site'

const links = [
  { to: '/about#intro', label: 'Profile' },
  { to: '/projects/creator-operations', label: 'Project 01' },
  { to: '/about#curiosities', label: 'Curiosity' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner wrap">
        <Link className="wordmark" to="/" onClick={closeMenu} aria-label={`${personalInfo.name} home`}>
          <span className="wordmark-mark">N</span>
          <span>{personalInfo.name}</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-lines" aria-hidden="true"><i /><i /></span>
        </button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
          <a className="nav-contact" href={`mailto:${personalInfo.email}`} onClick={closeMenu}>
            Get in touch <ArrowUpRight size={14} strokeWidth={1.8} />
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
