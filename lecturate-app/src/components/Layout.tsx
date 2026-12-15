import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import Icon from './Icon'
import { Loader } from './States'
import { useColorTheme } from '../lib/hooks'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/guide', label: 'How to Speak' },
  { to: '/topics', label: 'Topics' },
  { to: '/themes', label: 'Theme Banks' },
  { to: '/practice', label: 'Practice' },
]

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const { theme, toggle } = useColorTheme()

  // Close the mobile menu and start each new page at the top (unless jumping to an anchor).
  useEffect(() => {
    setMenuOpen(false)
    if (!hash) window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Lecturate home">
            <span className="brand-mark" aria-hidden="true">
              L
            </span>
            <span className="brand-name">Lecturate</span>
          </Link>

          <nav id="primary-nav" className={`nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} className="nav-link">
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggle}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
            <button
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              aria-label="Menu"
            >
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="main">
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>Lecturate</strong>
            <p className="muted">Lecturette &amp; group discussion preparation for selection boards.</p>
          </div>
          <p className="muted small">
            Facts and current affairs are current to late 2025. Check the latest figures before your test.
          </p>
        </div>
      </footer>
    </div>
  )
}
