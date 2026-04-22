import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../ThemeContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  const [setHoveredItem] = useState(null);
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const navRef = useRef(null);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { id: 'models', label: 'Models' },
    { id: 'electric', label: 'Electric' },
    { id: 'racetrack', label: 'Race Track' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setActiveItem(sectionId);
      setIsOpen(false);
    }
  };

  const handleNavHover = (e, id) => {
    setHoveredItem(id);
    const btn = e.currentTarget;
    const nav = navRef.current;
    if (!nav) return;
    const navRect = nav.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    setIndicatorStyle({
      width: btnRect.width,
      left: btnRect.left - navRect.left,
      opacity: 1,
    });
  };

  const handleNavLeave = () => {
    setHoveredItem(null);
    setIndicatorStyle(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Montserrat:wght@200;300;400;500;600&display=swap');

        :root {
          --nav-h: 80px;
        }

        /* Light Theme (default) */
        [data-theme="light"] {
          --nav-bg: rgba(245, 240, 232, 0.95);
          --nav-bg-scrolled: rgba(245, 240, 232, 0.98);
          --nav-text: #1a1510;
          --nav-text-muted: rgba(26, 21, 16, 0.65);
          --nav-border: rgba(154, 110, 46, 0.12);
          --nav-hover-bg: rgba(154, 110, 46, 0.08);
          --nav-indicator: #9A6E2E;
          --ham-color: #1a1510;
          --mobile-bg: rgba(245, 240, 232, 0.98);
        }

        /* Dark Theme */
        [data-theme="dark"] {
          --nav-bg: rgba(10, 10, 10, 0.95);
          --nav-bg-scrolled: rgba(10, 10, 10, 0.98);
          --nav-text: #ffffff;
          --nav-text-muted: rgba(255, 255, 255, 0.65);
          --nav-border: rgba(255, 255, 255, 0.08);
          --nav-hover-bg: rgba(255, 255, 255, 0.1);
          --nav-indicator: #C9A96E;
          --ham-color: #ffffff;
          --mobile-bg: rgba(10, 10, 10, 0.98);
        }

        .bmw-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 9000;
          height: var(--nav-h);
          transition: background 0.5s ease, border-color 0.5s ease, backdrop-filter 0.5s ease;
          font-family: 'Montserrat', sans-serif;
        }
        .bmw-nav.transparent {
          background: transparent;
          border-bottom: 1px solid transparent;
        }
        .bmw-nav.scrolled {
          background: var(--nav-bg-scrolled);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--nav-border);
        }

        .nav-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 40px;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
        }

        .nav-logo {
          flex-shrink: 0;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 1px;
          user-select: none;
        }
        .logo-top {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: var(--nav-text);
          line-height: 1;
        }
        .logo-sub {
          font-family: 'Montserrat', sans-serif;
          font-size: 7.5px;
          font-weight: 300;
          letter-spacing: 0.45em;
          color: var(--nav-text-muted);
          text-transform: uppercase;
          line-height: 1;
        }
        .nav-logo:hover .logo-top { opacity: 0.7; transition: opacity 0.3s; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0;
          position: relative;
        }
        .nav-link-btn {
          position: relative;
          padding: 10px 22px;
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'Montserrat', sans-serif;
          font-size: 9.5px;
          font-weight: 400;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--nav-text-muted);
          transition: color 0.3s ease;
          white-space: nowrap;
        }
        .nav-link-btn:hover,
        .nav-link-btn.active {
          color: var(--nav-text);
        }
        .nav-link-btn.active::after {
          content: '';
          position: absolute;
          bottom: 4px;
          left: 22px;
          right: 22px;
          height: 1px;
          background: var(--nav-text);
        }

        .nav-indicator {
          position: absolute;
          bottom: 4px;
          height: 1px;
          background: var(--nav-indicator);
          pointer-events: none;
          transition: left 0.3s cubic-bezier(0.65,0,0.35,1),
                      width 0.3s cubic-bezier(0.65,0,0.35,1),
                      opacity 0.2s ease;
        }

        .theme-toggle-btn {
          background: none;
          border: 1px solid var(--nav-border);
          cursor: pointer;
          color: var(--nav-text-muted);
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all 0.3s ease;
          font-size: 16px;
          margin-left: 16px;
        }
        .theme-toggle-btn:hover {
          color: var(--nav-text);
          border-color: var(--nav-indicator);
          background: var(--nav-hover-bg);
        }

        .nav-hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          flex-direction: column;
          gap: 5px;
          padding: 8px;
        }
        .ham-line {
          display: block;
          height: 1px;
          background: var(--ham-color);
          transition: transform 0.35s ease, opacity 0.25s ease, width 0.35s ease;
          transform-origin: left center;
        }
        .ham-line-1 { width: 24px; }
        .ham-line-2 { width: 16px; }
        .ham-line-3 { width: 20px; }
        .open .ham-line-1 { transform: rotate(45deg) translate(2px, -1px); width: 24px; }
        .open .ham-line-2 { opacity: 0; transform: scaleX(0); }
        .open .ham-line-3 { transform: rotate(-45deg) translate(2px, 1px); width: 24px; }

        .mobile-menu {
          position: fixed;
          top: var(--nav-h);
          left: 0;
          right: 0;
          background: var(--mobile-bg);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--nav-border);
          z-index: 8999;
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.5s cubic-bezier(0.65,0,0.35,1);
        }
        .mobile-menu.open {
          max-height: 420px;
        }
        .mobile-menu-inner {
          padding: 32px 40px 40px;
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 0;
          border-bottom: 1px solid var(--nav-border);
          background: none;
          border-left: none;
          border-right: none;
          border-top: none;
          cursor: pointer;
          text-align: left;
          font-family: 'Cormorant Garamond', serif;
          font-size: 28px;
          font-weight: 300;
          letter-spacing: 0.04em;
          color: var(--nav-text-muted);
          transition: color 0.3s ease, padding-left 0.3s ease;
        }
        .mobile-link:hover {
          color: var(--nav-text);
          padding-left: 12px;
        }
        .mobile-link:hover .mobile-arrow { opacity: 1; transform: translateX(0); }
        .mobile-arrow {
          font-size: 14px;
          color: var(--nav-text);
          opacity: 0;
          transform: translateX(-8px);
          transition: opacity 0.3s, transform 0.3s;
        }
        .mobile-num {
          font-family: 'Montserrat', sans-serif;
          font-size: 9px;
          font-weight: 300;
          color: var(--nav-text);
          letter-spacing: 0.2em;
          margin-right: 16px;
          opacity: 0.6;
        }
        .mobile-label-wrap {
          display: flex;
          align-items: baseline;
          gap: 12px;
        }

        @media (max-width: 900px) {
          .nav-links { display: none; }
          .nav-hamburger { display: flex; }
          .theme-toggle-btn { display: flex; }
        }
        @media (max-width: 480px) {
          .nav-inner { padding: 0 20px; }
          .mobile-menu-inner { padding: 24px 20px 32px; }
          .mobile-link { font-size: 22px; }
        }
      `}</style>

      <ScrollProgress theme={theme} />

      <nav className={`bmw-nav${scrolled ? ' scrolled' : ' transparent'}`}>
        <div className="nav-inner">
          <div className="nav-logo" onClick={() => scrollToSection('home')}>
            <span className="logo-top">BMW</span>
            <span className="logo-sub">Reimagined</span>
          </div>

          <div className="nav-links" ref={navRef} onMouseLeave={handleNavLeave}>
            <div className="nav-indicator" style={indicatorStyle} />
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-link-btn${activeItem === item.id ? ' active' : ''}`}
                onClick={() => scrollToSection(item.id)}
                onMouseEnter={(e) => handleNavHover(e, item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button
              className={`nav-hamburger${isOpen ? ' open' : ''}`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Menu"
            >
              <span className="ham-line ham-line-1" />
              <span className="ham-line ham-line-2" />
              <span className="ham-line ham-line-3" />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu${isOpen ? ' open' : ''}`}>
        <div className="mobile-menu-inner">
          {navItems.map((item, i) => (
            <button
              key={item.id}
              className="mobile-link"
              onClick={() => scrollToSection(item.id)}
            >
              <div className="mobile-label-wrap">
                <span className="mobile-num">0{i + 1}</span>
                {item.label}
              </div>
              <span className="mobile-arrow">→</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

const ScrollProgress = ({ theme }) => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrolled = doc.scrollTop;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const gradient = theme === 'light' 
    ? 'linear-gradient(to right, #9A6E2E, #C9A96E)'
    : 'linear-gradient(to right, #ffffff, #888888)';
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      height: '2px',
      width: `${progress}%`,
      background: gradient,
      zIndex: 9999,
      transition: 'width 0.1s linear',
      pointerEvents: 'none',
    }} />
  );
};

export default Navbar;