import { useState, useEffect, useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

const NAV_ITEMS = [
  { id: 'home',       label: 'Home' },
  { id: 'about',      label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects',   label: 'Projects' },
  { id: 'skills',     label: 'Skills' },
  { id: 'bootcamps',  label: 'Bootcamps' },
  { id: 'contact',    label: 'Contact' },
]

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { theme, toggleTheme } = useContext(ThemeContext)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      const sections = NAV_ITEMS.map(item => document.getElementById(item.id)).filter(Boolean)
      let current = 'home'
      sections.forEach(section => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= 120) current = section.id
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) element.scrollIntoView({ behavior: 'smooth' })
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo" onClick={() => scrollToSection('home')}>
          <span className="logo-bracket">&lt;</span>
          Shammas
          <span className="logo-bracket">/&gt;</span>
        </div>

        {/* Desktop links */}
        <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(item.id)
              }}
              className={`nav-link ${activeSection === item.id ? 'nav-link-active' : ''}`}
            >
              <span className="nav-link-label">{item.label}</span>
            </a>
          ))}
        </div>

        <div className="nav-actions">
          {/* Dark / Light toggle */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>

          {/* Hamburger */}
          <div
            className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          padding: 1.5rem 0;
          pointer-events: none; /* Let clicks pass through empty space */
        }

        .navbar.scrolled {
          padding: 1rem 0;
        }

        .nav-container {
          max-width: 960px;
          margin: 0 auto;
          padding: 0.65rem 1.25rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-radius: 100px;
          background: transparent;
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          border: 1px solid transparent;
          pointer-events: auto;
        }

        .navbar.scrolled .nav-container {
          background: var(--navbar-bg);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-medium);
        }

        .nav-logo {
          font-size: 1.35rem;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 2px;
          color: var(--text-primary);
          letter-spacing: -0.5px;
          transition: all 0.3s ease;
          user-select: none;
        }

        .nav-logo:hover {
          transform: scale(1.05);
        }

        .logo-bracket {
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-weight: 600;
          font-size: 1.2rem;
          transition: color 0.3s ease;
        }
        
        .nav-logo:hover .logo-bracket {
          color: var(--text-primary);
        }

        .nav-menu {
          display: flex;
          gap: 0.25rem;
          align-items: center;
        }

        .nav-link {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          color: var(--text-muted);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          padding: 0.5rem 1.1rem;
          border-radius: 100px;
          letter-spacing: 0.02em;
          user-select: none;
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .nav-link-active {
          color: var(--bg-primary) !important;
          background: var(--text-primary) !important;
          font-weight: 600;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
          transform: translateY(-1px);
        }

        .nav-indicator {
          display: none;
        }

        /* ── Actions ── */
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        /* ── Theme Toggle Button ── */
        .theme-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background: transparent;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          flex-shrink: 0;
        }

        .theme-toggle:hover {
          background: var(--text-primary);
          color: var(--bg-primary);
          border-color: var(--text-primary);
          transform: rotate(15deg) scale(1.1);
        }

        .theme-toggle svg {
          display: block;
        }

        /* ── Hamburger ── */
        .hamburger {
          display: none;
          flex-direction: column;
          cursor: pointer;
          gap: 5px;
          padding: 4px;
        }

        .hamburger span {
          width: 22px;
          height: 2px;
          background: var(--text-secondary);
          transition: all 0.3s ease;
          border-radius: 2px;
        }

        .hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .hamburger.active span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(7px, -6px); }

        @media (max-width: 900px) {
          .nav-container {
            margin: 0 1rem;
            max-width: 100%;
          }
          
          .nav-link {
            padding: 0.5rem 0.8rem;
            font-size: 0.85rem;
          }
        }

        @media (max-width: 768px) {
          .navbar { padding: 1rem 0; }
          .navbar.scrolled { padding: 0.5rem 0; }
          
          .nav-container {
            border-radius: 16px;
            padding: 0.75rem 1.25rem;
          }

          .nav-menu {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--bg-primary);
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 1rem;
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            z-index: -1;
          }

          .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
          }

          .nav-link { 
            font-size: 1.25rem; 
            padding: 0.75rem 2.5rem; 
            width: 80%;
            justify-content: center;
            border-radius: 12px;
          }

          .hamburger {
            display: flex;
            z-index: 1001;
          }
        }
      `}</style>
    </nav>
  )
}

export default Navbar
