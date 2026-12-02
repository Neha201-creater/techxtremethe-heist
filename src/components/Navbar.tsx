import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { EVENT_CONFIG } from '../config/eventConfig';
import './Navbar.css';

/* Exactly 6 nav items — matching the reference image */
const NAV_ITEMS = [
  { label: 'HOME',              path: '/',                  icon: '🏠' },
  { label: 'SCHEDULE',          path: '/schedule',           icon: '📅' },
  { label: 'SPONSORS',          path: '/sponsors',           icon: '🤝' },
  { label: 'PROBLEM\nSTATEMENT',path: '/problem-statement',  icon: '📋' },
  { label: 'FAQ',               path: '/faq',                icon: '❓' },
  { label: 'CONTACT',           path: '/contact',            icon: '✉️' },
];

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  return (
    <>
      <nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Desktop boards */}
        <div className="navbar__boards">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            const lines = item.label.split('\n');
            return (
              <Link
                key={item.path}
                to={item.path}
                className="nav-link"
                aria-current={isActive ? 'page' : undefined}
              >
                {/* Chains */}
                <div className="board-chains" aria-hidden="true">
                  <div className="chain-col">
                    {[1,2,3].map(i => <div key={i} className="chain-link" />)}
                  </div>
                  <div className="chain-col">
                    {[1,2,3].map(i => <div key={i} className="chain-link" />)}
                  </div>
                </div>
                {/* Wood board */}
                <div className={`nav-board ${isActive ? 'nav-board--active' : ''}`}>
                  {/* Wood grain lines */}
                  <div className="board-grain" aria-hidden="true" />
                  <span className="board-icon" aria-hidden="true">{item.icon}</span>
                  <span className="board-label">
                    {lines.map((line, i) => (
                      <span key={i} className="board-label-line">{line}</span>
                    ))}
                  </span>
                  {isActive && <div className="board-active-dot" />}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile hamburger */}
        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="drawer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="drawer-header">
                <span className="drawer-brand">TECHXTREAME</span>
                <button className="drawer-close" onClick={() => setMenuOpen(false)}>✕</button>
              </div>
              {NAV_ITEMS.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`drawer-item ${location.pathname === item.path ? 'drawer-item--active' : ''}`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label.replace('\n', ' ')}</span>
                </Link>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
