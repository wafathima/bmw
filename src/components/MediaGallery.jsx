import React from 'react';
import { motion } from 'framer-motion';
import bluecar from '../assets/bluecar.jpg';
import steering from '../assets/steering.jpg';
import whitecar from '../assets/whitecar.jpg';
import onroad from '../assets/onroad.jpg';
import track1 from '../assets/track1.jpg';
import track2 from '../assets/track2.jpg';
import track3 from '../assets/track3.jpg';
import track from '../assets/track.jpg';
import Footer from './Footer';

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;1,300;1,700&family=DM+Sans:wght@200;300;400;500&display=swap');

  .mg-root {
    --bg:        #F5F0E8;
    --bg2:       #EDE5D8;
    --bg3:       #E6DDD0;
    --card:      #FFFFFF;
    --text:      #1a1510;
    --muted:     rgba(26,21,16,0.58);
    --faint:     rgba(26,21,16,0.3);
    --gold:      #9A6E2E;
    --gold-dim:  rgba(154,110,46,0.22);
    --gold-faint:rgba(154,110,46,0.08);
    --img-f:     brightness(0.9) saturate(0.88);
    --img-fh:    brightness(1.02) saturate(1.05);
  }

  .mg-root * { box-sizing: border-box; margin: 0; padding: 0; }
  .mg-root {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    transition: background 0.5s, color 0.5s;
  }

  /* Shared */
  .mg-sec { padding: 100px 8%; }
  .mg-inner { max-width: 1400px; margin: 0 auto; }

  .mg-eye {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 14px;
  }
  .mg-eye-line { width: 28px; height: 1px; background: var(--gold); }
  .mg-eye-text {
    font-size: 9px;
    font-weight: 300;
    letter-spacing: 0.42em;
    text-transform: uppercase;
    color: var(--gold);
  }

  .mg-h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(40px, 5vw, 72px);
    font-weight: 300;
    line-height: 0.95;
    color: var(--text);
  }
  .mg-h2 em { font-style: italic; color: var(--gold); font-weight: 700; }

  /* ════════ MODELS — horizontal index strip ════════ */
  .mod-sec { background: var(--bg); }

  .mod-top {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: end;
    margin-bottom: 72px;
  }
  .mod-sub {
    font-size: 14px;
    font-weight: 300;
    line-height: 1.85;
    color: var(--muted);
    margin-top: 20px;
    max-width: 360px;
  }
  .mod-rule {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 32px;
  }
  .mod-diamond {
    width: 5px; height: 5px;
    background: var(--gold);
    transform: rotate(45deg);
    flex-shrink: 0;
  }
  .mod-rule-line {
    height: 1px;
    background: linear-gradient(to right, var(--gold), transparent);
    flex: 1;
  }
  .mod-cta {
    padding: 11px 30px;
    background: transparent;
    border: 1px solid var(--gold-dim);
    color: var(--gold);
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    font-weight: 300;
    letter-spacing: 0.38em;
    text-transform: uppercase;
    cursor: pointer;
    transition: border-color 0.3s, background 0.3s, color 0.3s;
    margin-top: 28px;
    display: inline-block;
  }
  .mod-cta:hover {
    border-color: var(--gold);
    background: var(--gold);
    color: var(--bg);
  }

  /* Index cards — one large + two stacked on right */
  .mod-grid {
    display: grid;
    grid-template-columns: 3fr 1fr;
    grid-template-rows: 540px;
    gap: 3px;
  }
  .mod-main { grid-row: 1; position: relative; overflow: hidden; cursor: pointer; }
  .mod-stack { grid-row: 1; display: flex; flex-direction: column; gap: 3px; }
  .mod-sm { flex: 1; position: relative; overflow: hidden; cursor: pointer; }

  .mod-img {
    width: 100%; height: 100%;
    object-fit: cover;
    filter: var(--img-f);
    transition: transform 1.1s cubic-bezier(0.25,0.46,0.45,0.94), filter 0.6s;
  }
  .mod-main:hover .mod-img,
  .mod-sm:hover .mod-img {
    transform: scale(1.05);
    filter: var(--img-fh);
  }

  .mod-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(245,240,232,0.92) 0%, transparent 55%);
  }

  .mod-content {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    padding: 28px 32px;
    transform: translateY(6px);
    transition: transform 0.4s ease;
  }
  .mod-main:hover .mod-content,
  .mod-sm:hover .mod-content { transform: translateY(0); }

  /* Large index number behind content */
  .mod-index {
    position: absolute;
    top: 20px; left: 28px;
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 100px;
    font-weight: 300;
    color: rgba(154,110,46,0.1);
    line-height: 1;
    pointer-events: none;
    transition: color 0.4s;
    user-select: none;
  }
  .mod-main:hover .mod-index { color: rgba(154,110,46,0.18); }

  .mod-tag {
    font-size: 8px;
    font-weight: 300;
    letter-spacing: 0.42em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 6px;
  }
  .mod-name {
    font-family: 'Playfair Display', serif;
    font-size: clamp(20px, 2.5vw, 36px);
    font-weight: 300;
    line-height: 1.05;
    color: #1a1510;
    margin-bottom: 8px;
  }
  .mod-desc {
    font-size: 12px;
    font-weight: 300;
    color: rgba(26,21,16,0.5);
    line-height: 1.7;
    max-width: 300px;
  }
  .mod-sm .mod-content { padding: 18px 20px; }
  .mod-sm .mod-name { font-size: 18px; }
  .mod-sm .mod-index { font-size: 60px; }

  /* Gold corner */
  .mod-corner {
    position: absolute;
    top: 18px; right: 18px;
    width: 22px; height: 22px;
    opacity: 0;
    transition: opacity 0.4s;
    pointer-events: none;
  }
  .mod-corner::before {
    content: ''; position: absolute; top: 0; right: 0;
    width: 100%; height: 1px; background: var(--gold);
  }
  .mod-corner::after {
    content: ''; position: absolute; top: 0; right: 0;
    width: 1px; height: 100%; background: var(--gold);
  }
  .mod-main:hover .mod-corner,
  .mod-sm:hover .mod-corner { opacity: 1; }

  /* ════════ ELECTRIC — asymmetric feature ════════ */
  .ev-sec { background: var(--bg2); }

  .ev-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 64px;
    flex-wrap: wrap;
    gap: 32px;
  }
  .ev-sub {
    font-size: 14px;
    font-weight: 300;
    line-height: 1.85;
    color: var(--muted);
    max-width: 340px;
  }

  /* Layout: 60/40 large card + two stacked */
  .ev-layout {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: 3px;
    align-items: stretch;
  }
  .ev-feature {
    position: relative;
    overflow: hidden;
    cursor: pointer;
    min-height: 580px;
    background: var(--card);
  }
  .ev-feature-img {
    position: absolute; inset: 0;
    width: 100%; height: 100%;
    object-fit: cover;
    filter: var(--img-f);
    transition: transform 1s ease, filter 0.6s;
  }
  .ev-feature:hover .ev-feature-img {
    transform: scale(1.04);
    filter: var(--img-fh);
  }
  .ev-feature-ov {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(245,240,232,0.95) 0%, rgba(245,240,232,0.3) 50%, transparent 75%);
  }
  .ev-feature-body {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    padding: 40px 44px;
  }
  .ev-feature-idx {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 10px;
    letter-spacing: 0.3em;
    color: var(--gold);
    margin-bottom: 12px;
    display: block;
  }
  .ev-feature-name {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 4vw, 56px);
    font-weight: 300;
    line-height: 0.95;
    color: #1a1510;
    margin-bottom: 12px;
  }
  .ev-feature-range {
    font-size: 9px;
    font-weight: 300;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: rgba(26,21,16,0.4);
    margin-bottom: 4px;
  }
  .ev-feature-price {
    font-size: 13px;
    font-weight: 300;
    color: rgba(26,21,16,0.5);
    margin-bottom: 28px;
  }
  .ev-feature-cta {
    display: flex;
    align-items: center;
    gap: 16px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    color: var(--gold);
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    font-weight: 300;
    letter-spacing: 0.38em;
    text-transform: uppercase;
    transition: gap 0.3s;
  }
  .ev-feature:hover .ev-feature-cta { gap: 24px; }
  .ev-feature-arrow {
    width: 32px; height: 1px;
    background: var(--gold);
    position: relative;
    transition: width 0.4s;
  }
  .ev-feature:hover .ev-feature-arrow { width: 48px; }
  .ev-feature-arrow::after {
    content: '';
    position: absolute; right: 0; top: -3px;
    width: 6px; height: 6px;
    border-top: 1px solid var(--gold);
    border-right: 1px solid var(--gold);
    transform: rotate(45deg);
  }

  /* Side stack */
  .ev-stack {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .ev-card {
    flex: 1;
    background: var(--card);
    border: 1px solid var(--gold-dim);
    display: flex;
    flex-direction: column;
    cursor: pointer;
    overflow: hidden;
    transition: border-color 0.4s;
  }
  .ev-card:hover { border-color: var(--gold); }
  .ev-card-img-wrap {
    height: 180px;
    overflow: hidden;
    position: relative;
  }
  .ev-card-img {
    width: 100%; height: 100%;
    object-fit: cover;
    filter: var(--img-f);
    transition: transform 0.9s ease, filter 0.5s;
  }
  .ev-card:hover .ev-card-img {
    transform: scale(1.07);
    filter: var(--img-fh);
  }
  .ev-card-img-fade {
    position: absolute; bottom: 0; left: 0; right: 0;
    height: 50px;
    background: linear-gradient(to bottom, transparent, var(--card));
  }
  .ev-card-body { padding: 20px 24px 24px; }
  .ev-card-idx {
    font-size: 8px;
    font-weight: 200;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: var(--gold);
    display: block;
    margin-bottom: 8px;
  }
  .ev-card-name {
    font-family: 'Playfair Display', serif;
    font-size: 26px;
    font-weight: 300;
    color: var(--text);
    margin-bottom: 6px;
    transition: color 0.3s;
  }
  .ev-card:hover .ev-card-name { color: var(--gold); }
  .ev-card-meta {
    font-size: 11px;
    font-weight: 300;
    color: var(--faint);
    margin-bottom: 16px;
  }
  .ev-card-divider {
    height: 1px;
    background: var(--gold-dim);
    margin-bottom: 14px;
    transition: background 0.4s;
  }
  .ev-card:hover .ev-card-divider { background: var(--gold); }
  .ev-card-cta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 8px;
    font-weight: 300;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: var(--faint);
    background: none;
    border: none;
    cursor: pointer;
    width: 100%;
    padding: 0;
    transition: color 0.3s;
  }
  .ev-card:hover .ev-card-cta { color: var(--gold); }
  .ev-arrow {
    width: 24px; height: 1px;
    background: var(--gold-dim);
    position: relative;
    transition: width 0.4s, background 0.3s;
  }
  .ev-card:hover .ev-arrow { width: 36px; background: var(--gold); }
  .ev-arrow::after {
    content: '';
    position: absolute; right: 0; top: -3px;
    width: 6px; height: 6px;
    border-top: 1px solid var(--gold-dim);
    border-right: 1px solid var(--gold-dim);
    transform: rotate(45deg);
    transition: border-color 0.3s;
  }
  .ev-card:hover .ev-arrow::after { border-color: var(--gold); }

  /* ════════ TRACK — full cinematic ════════ */
  .tr-sec { background: var(--bg3); padding: 0; }

  /* Hero — full width image with overlaid content */
  .tr-hero {
    position: relative;
    height: 80vh;
    min-height: 560px;
    overflow: hidden;
    cursor: pointer;
  }
  .tr-hero-img {
    width: 100%; height: 100%;
    object-fit: cover;
    filter: grayscale(75%) brightness(0.5);
    transition: filter 1.4s ease;
  }
  .tr-hero:hover .tr-hero-img { filter: grayscale(10%) brightness(0.65); }
  .tr-hero-ov {
    position: absolute; inset: 0;
    background: linear-gradient(
      135deg,
      rgba(245,240,232,0.9) 0%,
      rgba(245,240,232,0.4) 50%,
      transparent 75%
    );
  }

  /* Stats overlaid directly on image — top right */
  .tr-stats-overlay {
    position: absolute;
    top: 10%; right: 6%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px;
  }
  .tr-stat-box {
    padding: 20px 24px;
    background: rgba(245,240,232,0.72);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(154,110,46,0.18);
    text-align: center;
    min-width: 110px;
  }
  .tr-stat-val {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    font-weight: 300;
    color: #1a1510;
    line-height: 1;
    margin-bottom: 4px;
  }
  .tr-stat-unit {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 200;
    color: var(--gold);
  }
  .tr-stat-lbl {
    font-size: 7px;
    font-weight: 300;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: rgba(26,21,16,0.35);
    margin-top: 4px;
  }

  /* Hero text content */
  .tr-hero-content {
    position: absolute;
    bottom: 10%; left: 6%;
  }
  .tr-live {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 18px;
  }
  .tr-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #9A6E2E;
    animation: trPulse 2.2s ease-in-out infinite;
  }
  @keyframes trPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%      { opacity: 0.35; transform: scale(0.6); }
  }
  .tr-live-txt {
    font-size: 8px;
    font-weight: 300;
    letter-spacing: 0.42em;
    text-transform: uppercase;
    color: rgba(154,110,46,0.8);
  }
  .tr-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(56px, 8vw, 110px);
    font-weight: 300;
    line-height: 0.9;
    color: #1a1510;
    margin-bottom: 14px;
  }
  .tr-title em { font-style: italic; color: #9A6E2E; font-weight: 700; }
  .tr-meta {
    font-size: 9px;
    font-weight: 200;
    letter-spacing: 0.3em;
    color: rgba(26,21,16,0.3);
    text-transform: uppercase;
  }

  /* Below-hero: text + gallery side by side */
  .tr-lower {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 0;
    background: var(--bg3);
  }
  .tr-lower-text {
    padding: 64px 48px;
    border-right: 1px solid var(--gold-dim);
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .tr-lower-sub {
    font-size: 14px;
    font-weight: 300;
    line-height: 1.85;
    color: var(--muted);
    margin-top: 20px;
    margin-bottom: 36px;
  }
  .tr-btn {
    padding: 12px 30px;
    background: var(--gold);
    border: none;
    color: var(--bg);
    font-family: 'DM Sans', sans-serif;
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 0.38em;
    text-transform: uppercase;
    cursor: pointer;
    display: inline-block;
    transition: opacity 0.3s;
    align-self: flex-start;
  }
  .tr-btn:hover { opacity: 0.85; }

  /* Gallery grid */
  .tr-gallery {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 3px;
  }
  .tr-gallery-item {
    position: relative;
    overflow: hidden;
    cursor: pointer;
    height: 220px;
  }
  .tr-gallery-item:first-child {
    grid-column: 1 / 3;
    height: 240px;
  }
  .tr-gallery-item img {
    width: 100%; height: 100%;
    object-fit: cover;
    filter: var(--img-f);
    transition: transform 0.9s ease, filter 0.5s;
  }
  .tr-gallery-item:hover img {
    transform: scale(1.06);
    filter: var(--img-fh);
  }
  .tr-gallery-mask {
    position: absolute; inset: 0;
    background: rgba(154,110,46,0.06);
    opacity: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.4s;
  }
  .tr-gallery-item:hover .tr-gallery-mask { opacity: 1; }
  .tr-gallery-lbl {
    font-size: 8px;
    font-weight: 300;
    letter-spacing: 0.42em;
    text-transform: uppercase;
    color: #1a1510;
    border: 1px solid rgba(154,110,46,0.5);
    padding: 9px 20px;
  }

  /* Responsive */
  @media (max-width: 1024px) {
    .mod-grid { grid-template-columns: 1fr; grid-template-rows: 400px 200px 200px; }
    .mod-stack { flex-direction: row; }
    .mod-sm { flex: 1; }
    .ev-layout { grid-template-columns: 1fr; }
    .ev-feature { min-height: 420px; }
    .ev-stack { flex-direction: row; }
    .ev-card { flex: 1; }
    .ev-card-img-wrap { height: 140px; }
    .tr-stats-overlay { grid-template-columns: 1fr 1fr; top: 6%; right: 4%; }
    .tr-lower { grid-template-columns: 1fr; }
    .tr-lower-text { border-right: none; border-bottom: 1px solid var(--gold-dim); padding: 48px 32px; }
    .tr-gallery { grid-template-columns: 1fr 1fr; }
    .mod-top { grid-template-columns: 1fr; gap: 24px; }
  }
  @media (max-width: 640px) {
    .mg-sec { padding: 72px 6%; }
    .ev-stack { flex-direction: column; }
    .mod-stack { flex-direction: column; }
    .tr-stats-overlay { display: none; }
    .tr-gallery { grid-template-columns: 1fr; }
    .tr-gallery-item:first-child { grid-column: 1; }
  }
`;

const up = (d = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.85, delay: d, ease: [0.25, 0.46, 0.45, 0.94] },
});
const fi = (d = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.9, delay: d },
});

const Eyebrow = ({ text }) => (
  <div className="mg-eye">
    <div className="mg-eye-line" /><span className="mg-eye-text">{text}</span>
  </div>
);

/* ── Models ─────────────────────────────────────────────────── */
const ModelsSection = () => (
  <section id="models" className="mg-sec mod-sec">
    <div className="mg-inner">
      <div className="mod-top">
        <motion.div {...up()}>
          <Eyebrow text="The Fleet" />
          <h2 className="mg-h2">Precision<br /><em>Engineering</em></h2>
        </motion.div>
        <motion.div {...up(0.15)}>
          <p className="mod-sub">
            Every BMW is built at the intersection of artistry and precision —
            crafted to elevate every journey, every road.
          </p>
          <div className="mod-rule">
            <div className="mod-diamond" /><div className="mod-rule-line" />
          </div>
          <button className="mod-cta">View All Models →</button>
        </motion.div>
      </div>

      <motion.div {...fi(0.1)} className="mod-grid">
        {/* Large feature card */}
        <div className="mod-main">
          <img src={bluecar} alt="BMW M8" className="mod-img" />
          <div className="mod-overlay" />
          <span className="mod-index">01</span>
          <div className="mod-corner" />
          <div className="mod-content">
            <div className="mod-tag">Flagship · M Division</div>
            <div className="mod-name">The New M8<br />Competition</div>
            <div className="mod-desc">617 hp. 0–100 in 3.2s. Uncompromising luxury meets track-bred performance.</div>
          </div>
        </div>

        {/* Right stack */}
        <div className="mod-stack">
          <div className="mod-sm">
            <img src={steering} alt="Interior" className="mod-img" />
            <div className="mod-overlay" />
            <span className="mod-index">02</span>
            <div className="mod-corner" />
            <div className="mod-content">
              <div className="mod-tag">Interiors</div>
              <div className="mod-name">Bespoke<br />Craft</div>
            </div>
          </div>
          <div className="mod-sm">
            <img src={onroad} alt="On Road" className="mod-img" />
            <div className="mod-overlay" />
            <span className="mod-index">03</span>
            <div className="mod-corner" />
            <div className="mod-content">
              <div className="mod-tag">Performance</div>
              <div className="mod-name">M Sport<br />DNA</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

/* ── Electric ────────────────────────────────────────────────── */
const ElectricSection = () => (
  <section id="electric" className="mg-sec ev-sec">
    <div className="mg-inner">
      <div className="ev-top">
        <motion.div {...up()}>
          <Eyebrow text="The Future" />
          <h2 className="mg-h2">The <em>i</em><br />Generation</h2>
        </motion.div>
        <motion.p {...up(0.15)} className="ev-sub">
          Quietly powerful. Responsibly fast. The ultimate electric
          machines — for those who refuse to compromise.
        </motion.p>
      </div>

      <motion.div {...fi(0.1)} className="ev-layout">
        {/* Feature card */}
        <div className="ev-feature">
          <img src={whitecar} alt="i7 M70" className="ev-feature-img" />
          <div className="ev-feature-ov" />
          <div className="ev-feature-body">
            <span className="ev-feature-idx">01 · i Series</span>
            <div className="ev-feature-name">i7<br />M70 xDrive</div>
            <div className="ev-feature-range">Range · 560 km</div>
            <div className="ev-feature-price">From $125,000</div>
            <button className="ev-feature-cta">
              Configure
              <div className="ev-feature-arrow" />
            </button>
          </div>
        </div>

        {/* Side stack */}
        <div className="ev-stack">
          {[
            { name: 'i4 M50',      range: '510 km', price: 'From $68,000',  img: onroad,   idx: '02' },
            { name: 'iX xDrive50', range: '630 km', price: 'From $84,000',  img: whitecar, idx: '03' },
          ].map(car => (
            <div className="ev-card" key={car.name}>
              <div className="ev-card-img-wrap">
                <img src={car.img} alt={car.name} className="ev-card-img" />
                <div className="ev-card-img-fade" />
              </div>
              <div className="ev-card-body">
                <span className="ev-card-idx">{car.idx} · i Series</span>
                <div className="ev-card-name">{car.name}</div>
                <div className="ev-card-meta">{car.range} · {car.price}</div>
                <div className="ev-card-divider" />
                <button className="ev-card-cta">
                  <span>Configure</span>
                  <div className="ev-arrow" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

/* ── Track ───────────────────────────────────────────────────── */
const trackStats = [
  { val: '20.8', unit: 'km', lbl: 'Circuit' },
  { val: '73',   unit: '',   lbl: 'Corners'  },
  { val: '300',  unit: 'm',  lbl: 'Elevation'},
  { val: '1.5',  unit: 'g',  lbl: 'G-Force'  },
];

const RaceTrackSection = () => (
  <section id="racetrack" className="tr-sec">
    {/* Full-bleed hero */}
    <motion.div {...fi()} className="tr-hero">
      <img src={track} alt="Nürburgring" className="tr-hero-img" />
      <div className="tr-hero-ov" />

      {/* Stats overlaid top-right */}
      <div className="tr-stats-overlay">
        {trackStats.map((s, i) => (
          <div className="tr-stat-box" key={i}>
            <div className="tr-stat-val">
              {s.val}{s.unit && <span className="tr-stat-unit">{s.unit}</span>}
            </div>
            <div className="tr-stat-lbl">{s.lbl}</div>
          </div>
        ))}
      </div>

      {/* Text bottom-left */}
      <div className="tr-hero-content">
        <div className="tr-live">
          <div className="tr-dot" />
          <span className="tr-live-txt">Live Timing · Active Session</span>
        </div>
        <div className="tr-title">
          Nord-<br /><em>schleife</em>
        </div>
        <div className="tr-meta">Laps completed 2024 · 14,829</div>
      </div>
    </motion.div>

    {/* Below hero: copy + gallery */}
    <div className="tr-lower">
      <motion.div {...up(0.1)} className="tr-lower-text">
        <Eyebrow text="Motorsport Heritage" />
        <h2 className="mg-h2">Born on<br /><em>Track.</em></h2>
        <p className="tr-lower-sub">
          Where physics meets adrenaline. Every BMW is forged at the
          legendary Nürburgring Nordschleife — the Green Hell.
        </p>
        <button className="tr-btn">Book Experience</button>
      </motion.div>

      <motion.div {...fi(0.15)} className="tr-gallery">
        {[track1, track2, track3].map((src, i) => (
          <div className={`tr-gallery-item`} key={i}>
            <img src={src} alt={`Track ${i + 1}`} />
            <div className="tr-gallery-mask">
              <span className="tr-gallery-lbl">View Gallery</span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

/* ── Root ─────────────────────────────────────────────────────── */
const MediaGallery = () => {
  return (
    <div className="mg-root">
      <style>{CSS}</style>
      <ModelsSection />
      <ElectricSection />
      <RaceTrackSection />
    </div>
  );
};

export default MediaGallery;