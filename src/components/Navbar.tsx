import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <header className={`navbar-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" aria-label="MedivoAI Home">
          <img
            src="/brand/medivoai-icon-for-light.svg"
            alt="MedivoAI"
            className="navbar-icon-mobile"
            width={34}
            height={34}
          />
          <img
            src="/brand/medivoai-logo-primary-for-light.svg"
            alt="MedivoAI"
            className="navbar-logo-desktop"
            width={138}
            height={25}
          />
          <span className="navbar-tagline-divider">Clinic Care, Made Easier.</span>
        </Link>

        <div className="navbar-right">
          <nav className="navbar-nav" aria-label="Primary Navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/solutions" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Solutions
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Contact
            </NavLink>
          </nav>

          <Link to="/book-demo" className="btn btn-primary navbar-cta">
            Book a Demo
          </Link>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Subtle scroll-progress bar matching Trevolk header */}
      <div
        className="navbar-scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Mobile & Tablet Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="container mobile-drawer-inner">
          <NavLink to="/" end className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/solutions" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
            Solutions
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>
            Contact
          </NavLink>
          <div className="mobile-drawer-cta">
            <Link to="/book-demo" className="btn btn-primary btn-lg mobile-cta-full">
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
