import React, { useEffect, useRef, useState } from 'react';
import video from '../assets/video.mp4';
import { useTheme } from '../ThemeContext';

const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
      });
    };
    const el = heroRef.current;
    el?.addEventListener('mousemove', handleMouseMove);
    return () => el?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,700&family=DM+Sans:wght@200;300;400;500&display=swap');

        /* Light Theme */
        [data-theme="light"] {
          --hero-bg: #F5F0E8;
          --hero-gold: #9A6E2E;
          --hero-gold-light: #C9A96E;
          --hero-text-primary: #1a1510;
          --hero-text-muted: rgba(26, 21, 16, 0.55);
          --hero-text-faint: rgba(26, 21, 16, 0.3);
          --hero-border: rgba(154, 110, 46, 0.2);
          --hero-overlay: linear-gradient(to right, #F5F0E8 0%, transparent 100%);
          --hero-stat-border: rgba(154, 110, 46, 0.2);
          --video-filter: brightness(0.85) saturate(0.9) sepia(0.05);
        }

        /* Dark Theme */
        [data-theme="dark"] {
          --hero-bg: #141210;
          --hero-gold: #C9A96E;
          --hero-gold-light: #E8D5B0;
          --hero-text-primary: #F5F0E8;
          --hero-text-muted: rgba(245, 240, 232, 0.55);
          --hero-text-faint: rgba(245, 240, 232, 0.3);
          --hero-border: rgba(201, 169, 110, 0.2);
          --hero-overlay: linear-gradient(to right, #141210 0%, transparent 100%);
          --hero-stat-border: rgba(201, 169, 110, 0.2);
          --video-filter: brightness(0.6) saturate(0.7) sepia(0.15);
        }

        .hero-root {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 600px;
          background: var(--hero-bg);
          overflow: hidden;
          display: flex;
          font-family: 'DM Sans', sans-serif;
        }

        .hero-noise {
          position: absolute;
          inset: 0;
          z-index: 1;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          opacity: 0.4;
          pointer-events: none;
        }

        .hero-glow {
          position: absolute;
          top: -10%;
          left: -5%;
          width: 70%;
          height: 120%;
          z-index: 2;
          background: radial-gradient(ellipse at 20% 50%, var(--hero-gold) 0%, transparent 65%);
          opacity: 0.07;
          pointer-events: none;
        }

        .panel-left {
          position: relative;
          z-index: 10;
          width: 52%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 5% 0 6%;
        }

        .panel-right {
          position: relative;
          z-index: 5;
          width: 48%;
          overflow: hidden;
        }
        .panel-right video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: var(--video-filter);
          transition: transform 0.1s ease-out;
          will-change: transform;
        }
        .panel-right::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 180px;
          z-index: 2;
          background: var(--hero-overlay);
        }
        .panel-right::after {
          content: '';
          position: absolute;
          top: 12%; bottom: 12%; left: 0;
          width: 1px;
          z-index: 3;
          background: linear-gradient(to bottom, transparent, var(--hero-gold) 30%, var(--hero-gold) 70%, transparent);
        }

        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 28px;
          animation: hFadeUp 0.9s ease 0.5s both;
        }
        .eyebrow-line {
          width: 32px;
          height: 1px;
          background: var(--hero-gold);
        }
        .eyebrow-text {
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 0.38em;
          color: var(--hero-gold);
          text-transform: uppercase;
        }

        .hero-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(60px, 7vw, 100px);
          font-weight: 400;
          line-height: 1;
          color: var(--hero-text-primary);
          letter-spacing: -0.01em;
          margin: 0 0 6px;
          animation: hFadeUp 1s ease 0.65s both;
        }
        .hero-title em {
          font-style: italic;
          color: var(--hero-gold);
          font-weight: 700;
        }
        .hero-subtitle {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(16px, 2.2vw, 26px);
          font-weight: 400;
          font-style: italic;
          color: var(--hero-text-muted);
          margin: 0 0 36px;
          animation: hFadeUp 1s ease 0.75s both;
        }

        .hero-rule {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 32px;
          animation: hExpandRule 1.2s ease 0.9s both;
        }
        .rule-diamond {
          width: 5px;
          height: 5px;
          background: var(--hero-gold);
          transform: rotate(45deg);
          flex-shrink: 0;
        }
        .rule-line {
          height: 1px;
          background: linear-gradient(to right, var(--hero-gold), var(--hero-border));
          flex: 1;
          max-width: 200px;
        }

        .hero-desc {
          font-size: clamp(13px, 1.1vw, 15px);
          font-weight: 300;
          line-height: 1.85;
          color: var(--hero-text-muted);
          max-width: 380px;
          margin: 0 0 48px;
          animation: hFadeUp 1s ease 1s both;
        }

        .hero-actions {
          display: flex;
          align-items: center;
          gap: 20px;
          animation: hFadeUp 0.9s ease 1.15s both;
        }
        .btn-gold {
          padding: 13px 38px;
          background: var(--hero-gold);
          border: none;
          color: var(--hero-bg);
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          cursor: pointer;
          transition: opacity 0.3s;
        }
        .btn-gold:hover { opacity: 0.88; }

        .btn-ghost {
          padding: 13px 24px;
          background: transparent;
          border: 1px solid var(--hero-border);
          color: var(--hero-gold-light);
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.3s, color 0.3s;
        }
        .btn-ghost:hover {
          border-color: var(--hero-gold);
          color: var(--hero-gold);
        }

        .hero-stats {
          position: absolute;
          bottom: 8%;
          left: 6%;
          z-index: 20;
          display: flex;
          animation: hFadeUp 0.9s ease 1.3s both;
        }
        .hero-stat {
          padding: 0 32px;
          border-right: 1px solid var(--hero-stat-border);
        }
        .hero-stat:first-child { padding-left: 0; }
        .hero-stat:last-child { border-right: none; }
        .stat-val {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 32px;
          font-weight: 400;
          color: var(--hero-text-primary);
          line-height: 1;
          margin-bottom: 5px;
        }
        .stat-val sup {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 300;
          color: var(--hero-gold);
          vertical-align: super;
        }
        .stat-lbl {
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 0.28em;
          color: var(--hero-text-faint);
          text-transform: uppercase;
        }

        .hero-year-tag {
          position: absolute;
          top: 28%;
          right: 6%;
          z-index: 20;
          writing-mode: vertical-rl;
          text-orientation: mixed;
          font-family: 'DM Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 0.4em;
          color: var(--hero-gold);
          opacity: 0.5;
          text-transform: uppercase;
          animation: hFadeIn 1.2s ease 1.4s both;
        }

        .hero-scroll {
          position: absolute;
          bottom: 8%;
          right: 6%;
          z-index: 20;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          animation: hFadeIn 1s ease 1.6s both;
        }
        .scroll-label {
          writing-mode: vertical-rl;
          font-size: 8px;
          font-weight: 300;
          letter-spacing: 0.4em;
          color: var(--hero-text-faint);
          text-transform: uppercase;
        }
        .scroll-track {
          width: 1px;
          height: 48px;
          background: var(--hero-border);
          position: relative;
          overflow: hidden;
        }
        .scroll-fill {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 40%;
          background: var(--hero-gold);
          animation: hScrollFill 2.2s ease-in-out infinite;
        }

        @keyframes hFadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hFadeDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hFadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes hExpandRule {
          from { opacity: 0; transform: scaleX(0); transform-origin: left; }
          to   { opacity: 1; transform: scaleX(1); }
        }
        @keyframes hScrollFill {
          0%   { top: -40%; opacity: 1; }
          60%  { top: 100%; opacity: 0.6; }
          100% { top: 100%; opacity: 0; }
        }

        @media (max-width: 768px) {
          .hero-root { flex-direction: column; }
          .panel-left { width: 100%; padding: 100px 6% 40px; }
          .panel-right { width: 100%; height: 45%; position: relative; flex-shrink: 0; }
          .panel-right::before { display: none; }
          .panel-right::after  { display: none; }
          .hero-year-tag { display: none; }
          .hero-stat { padding: 0 18px; }
        }
      `}</style>

      <section ref={heroRef} className="hero-root">
        <div className="hero-noise" />
        <div className="hero-glow" />

        <div className="panel-left">
          <div className="hero-eyebrow">
            <div className="eyebrow-line" />
            <span className="eyebrow-text">7 Series · xDrive60 · M Sport</span>
          </div>

          <h1 className="hero-title">The <em>i7</em></h1>
          <p className="hero-subtitle">Electric. Elevated. Eternal.</p>

          <div className="hero-rule">
            <div className="rule-diamond" />
            <div className="rule-line" />
          </div>

          <p className="hero-desc">
            Where precision engineering meets the art of living well.
            The BMW i7 redefines what a luxury saloon can be — silently
            commanding, effortlessly swift, and endlessly refined.
          </p>

          <div className="hero-actions">
            <button className="btn-gold">Configure Yours</button>
            <button className="btn-ghost">Schedule a Drive</button>
          </div>
        </div>

        <div className="panel-right">
          <video
            autoPlay loop muted playsInline
            style={{
              transform: `scale(1.05) translate(${mousePos.x * 0.25}px, ${mousePos.y * 0.25}px)`
            }}
          >
            <source src={video} type="video/mp4" />
          </video>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="stat-val">3.7<sup>s</sup></div>
            <div className="stat-lbl">0 – 100 km/h</div>
          </div>
          <div className="hero-stat">
            <div className="stat-val">625<sup>km</sup></div>
            <div className="stat-lbl">WLTP Range</div>
          </div>
          <div className="hero-stat">
            <div className="stat-val">544<sup>hp</sup></div>
            <div className="stat-lbl">System Output</div>
          </div>
        </div>

        <div className="hero-year-tag">BMW 2025 · M Sport Edition</div>

        <div className="hero-scroll">
          <span className="scroll-label">Scroll</span>
          <div className="scroll-track">
            <div className="scroll-fill" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;