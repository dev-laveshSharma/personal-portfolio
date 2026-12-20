import { useEffect, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'

function Layout() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef(null)
  useReveal(mainRef)

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
          block: hash === '#contact' ? 'end' : 'start',
        })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" ref={mainRef}><Outlet /></main>
      <Footer />
    </>
  )
}

export default Layout
