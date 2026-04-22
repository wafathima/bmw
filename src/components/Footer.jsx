import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';

const Footer = () => {
  const { theme } = useTheme();

  const footerLinks = {
    Models: ['BMW M Series', 'BMW i Series', 'BMW X Series', 'BMW 3/4/5/7 Series'],
    'Quick Links': ['Build Your Own', 'Find a Dealer', 'Test Drive', 'Service & Maintenance'],
    Explore: ['BMW Museum', 'Motorsport', 'BMW Group', 'Sustainability'],
    Support: ['Contact Us', 'Support Center', 'Recall Information', 'Privacy Policy']
  };

  const socialLinks = ['Instagram', 'Twitter', 'YouTube', 'LinkedIn'];

  const footerFadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
  };

  return (
    <footer className="footer-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Montserrat:wght@200;300;400;500;600;700&display=swap');

        /* Light Theme */
        [data-theme="light"] {
          --footer-bg: #F5F0E8;
          --footer-text: #1a1510;
          --footer-text-muted: rgba(26, 21, 16, 0.45);
          --footer-text-faint: rgba(26, 21, 16, 0.25);
          --footer-border: rgba(154, 110, 46, 0.12);
          --footer-gold: #9A6E2E;
          --footer-input-border: rgba(154, 110, 46, 0.2);
          --footer-scroll-bg: rgba(154, 110, 46, 0.05);
          --footer-scroll-border: rgba(154, 110, 46, 0.15);
        }

        /* Dark Theme */
        [data-theme="dark"] {
          --footer-bg: #0a0a0a;
          --footer-text: #ffffff;
          --footer-text-muted: rgba(255, 255, 255, 0.45);
          --footer-text-faint: rgba(255, 255, 255, 0.25);
          --footer-border: rgba(255, 255, 255, 0.08);
          --footer-gold: #C9A96E;
          --footer-input-border: rgba(255, 255, 255, 0.2);
          --footer-scroll-bg: rgba(255, 255, 255, 0.05);
          --footer-scroll-border: rgba(255, 255, 255, 0.15);
        }

        .footer-root {
          background: var(--footer-bg);
          color: var(--footer-text);
          font-family: 'Montserrat', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .footer-root::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, 
            transparent 0%, 
            var(--footer-border) 25%, 
            var(--footer-gold) 50%, 
            var(--footer-border) 75%, 
            transparent 100%
          );
        }

        .footer-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 80px 60px 40px;
        }

        .footer-main {
          display: grid;
          grid-template-columns: 1.5fr 2fr;
          gap: 60px;
          margin-bottom: 60px;
          padding-bottom: 60px;
          border-bottom: 1px solid var(--footer-border);
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .footer-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 42px;
          font-weight: 300;
          letter-spacing: -0.02em;
          line-height: 1;
          margin: 0;
          color: var(--footer-text);
        }

        .footer-logo em {
          font-style: italic;
          color: var(--footer-gold);
        }

        .footer-tagline {
          font-size: 12px;
          font-weight: 300;
          line-height: 1.7;
          color: var(--footer-text-muted);
          max-width: 280px;
        }

        .footer-newsletter {
          margin-top: 8px;
        }

        .newsletter-label {
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--footer-text-faint);
          margin-bottom: 16px;
          display: block;
        }

        .newsletter-form {
          display: flex;
          gap: 0;
          border-bottom: 1px solid var(--footer-input-border);
          transition: border-color 0.3s ease;
        }

        .newsletter-form:hover {
          border-bottom-color: var(--footer-gold);
        }

        .newsletter-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 12px 0;
          color: var(--footer-text);
          font-size: 11px;
          font-weight: 300;
          letter-spacing: 0.02em;
          outline: none;
        }

        .newsletter-input::placeholder {
          color: var(--footer-text-faint);
          font-weight: 300;
        }

        .newsletter-btn {
          background: transparent;
          border: none;
          color: var(--footer-text-faint);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          cursor: pointer;
          padding: 12px 0;
          transition: color 0.3s ease;
        }

        .newsletter-btn:hover {
          color: var(--footer-gold);
        }

        .footer-links-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
        }

        .footer-links-column h4 {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: var(--footer-text-faint);
          margin-bottom: 24px;
        }

        .footer-links-column ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links-column li {
          margin-bottom: 14px;
        }

        .footer-links-column a {
          color: var(--footer-text-muted);
          text-decoration: none;
          font-size: 11px;
          font-weight: 300;
          letter-spacing: 0.02em;
          transition: color 0.3s ease, letter-spacing 0.3s ease;
          display: inline-block;
        }

        .footer-links-column a:hover {
          color: var(--footer-gold);
          letter-spacing: 0.04em;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 24px;
        }

        .footer-copyright {
          font-size: 9px;
          font-weight: 300;
          color: var(--footer-text-faint);
          letter-spacing: 0.02em;
        }

        .footer-social {
          display: flex;
          gap: 32px;
        }

        .footer-social a {
          color: var(--footer-text-faint);
          text-decoration: none;
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          transition: color 0.3s ease;
        }

        .footer-social a:hover {
          color: var(--footer-gold);
        }

        .footer-legal {
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
        }

        .footer-legal a {
          color: var(--footer-text-faint);
          text-decoration: none;
          font-size: 8px;
          font-weight: 300;
          letter-spacing: 0.02em;
          transition: color 0.3s ease;
        }

        .footer-legal a:hover {
          color: var(--footer-gold);
        }

        .scroll-top {
          position: fixed;
          bottom: 32px;
          right: 32px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--footer-scroll-bg);
          border: 1px solid var(--footer-scroll-border);
          backdrop-filter: blur(10px);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 100;
        }

        .scroll-top:hover {
          background: var(--footer-scroll-border);
          border-color: var(--footer-gold);
          transform: translateY(-4px);
        }

        .scroll-top svg {
          width: 18px;
          height: 18px;
          stroke: var(--footer-text);
          stroke-width: 1.5;
        }

        @media (max-width: 1024px) {
          .footer-container { padding: 60px 32px 40px; }
          .footer-main { grid-template-columns: 1fr; gap: 48px; }
          .footer-links-grid { grid-template-columns: repeat(2, 1fr); }
          .footer-tagline { max-width: 100%; }
        }

        @media (max-width: 640px) {
          .footer-container { padding: 48px 20px 32px; }
          .footer-links-grid { grid-template-columns: 1fr; gap: 32px; }
          .footer-bottom { flex-direction: column; text-align: center; }
          .footer-legal { justify-content: center; }
          .scroll-top { bottom: 20px; right: 20px; width: 38px; height: 38px; }
        }
      `}</style>

      <div className="footer-container">
        <div className="footer-main">
          <motion.div className="footer-brand" {...footerFadeUp}>
            <h3 className="footer-logo">BMW<br /><em>M</em></h3>
            <p className="footer-tagline">
              The Ultimate Driving Machine — engineered for those who demand 
              perfection in every curve, every straight, every moment.
            </p>
            <div className="footer-newsletter">
              <span className="newsletter-label">Subscribe to M Moments</span>
              <div className="newsletter-form">
                <input type="email" placeholder="Email address" className="newsletter-input" />
                <button className="newsletter-btn">Subscribe →</button>
              </div>
            </div>
          </motion.div>

          <div className="footer-links-grid">
            {Object.entries(footerLinks).map(([title, links], idx) => (
              <motion.div 
                key={title} 
                className="footer-links-column"
                {...footerFadeUp}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
              >
                <h4>{title}</h4>
                <ul>
                  {links.map((link) => (
                    <li key={link}><a href="#">{link}</a></li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <motion.div className="footer-copyright" {...footerFadeUp} transition={{ duration: 0.7, delay: 0.3 }}>
            © 2024 BMW M Automobiles • Crafted for the Driven
          </motion.div>
          
          <motion.div className="footer-social" {...footerFadeUp} transition={{ duration: 0.7, delay: 0.35 }}>
            {socialLinks.map((social) => (
              <a key={social} href="#">{social}</a>
            ))}
          </motion.div>
          
          <motion.div className="footer-legal" {...footerFadeUp} transition={{ duration: 0.7, delay: 0.4 }}>
            <a href="#">Legal</a>
            <a href="#">Cookie Settings</a>
            <a href="#">Accessibility</a>
          </motion.div>
        </div>
      </div>

      <motion.button 
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </motion.button>
    </footer>
  );
};

export default Footer;