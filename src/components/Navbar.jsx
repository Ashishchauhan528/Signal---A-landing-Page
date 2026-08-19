import StatusDot from './StatusDot.jsx'
import './Navbar.css'

export default function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <nav className="navbar__inner wrap">
        <div className="navbar__logo">
          <StatusDot status="ok" pulse />
          Signal
        </div>

        <div className="navbar__links">
          <a href="#product">Product</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
        </div>

        <div className="navbar__actions">
          <button
            className="navbar__theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            )}
          </button>
          <a href="#pricing" className="navbar__cta">Start monitoring</a>
        </div>
      </nav>
    </header>
  )
}