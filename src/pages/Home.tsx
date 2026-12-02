import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCountdown } from '../hooks/useCountdown';
import { EVENT_CONFIG } from '../config/eventConfig';
import './Home.css';

/* ═══════════════════════════════════════════════════════════
   COUNTDOWN PANEL — matches the dark charcoal panels in image
═══════════════════════════════════════════════════════════ */
function CountdownPanel({ value, label, isSeconds }: {
  value: number;
  label: string;
  isSeconds?: boolean;
}) {
  const display = String(value).padStart(2, '0');
  return (
    <div className={`cd-panel${isSeconds ? ' cd-panel--sec' : ''}`}>
      <div className={`cd-num${isSeconds ? ' cd-num--green' : ''}`}>{display}</div>
      <div className="cd-sep-line" aria-hidden="true" />
      <div className="cd-lbl">{label}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SHIELD EMBLEM — the purple T-shield beside the logo
═══════════════════════════════════════════════════════════ */
function ShieldT() {
  return (
    <svg className="shield-svg" viewBox="0 0 90 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="shbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#9333ea"/>
          <stop offset="40%"  stopColor="#7c3aed"/>
          <stop offset="100%" stopColor="#4c1d95"/>
        </linearGradient>
        <linearGradient id="shgold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#fde68a"/>
          <stop offset="50%"  stopColor="#f59e0b"/>
          <stop offset="100%" stopColor="#b45309"/>
        </linearGradient>
        <filter id="shd">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000" floodOpacity="0.8"/>
        </filter>
      </defs>
      {/* Shield shape */}
      <path
        d="M45 3 L85 20 L85 62 Q85 95 45 108 Q5 95 5 62 L5 20 Z"
        fill="url(#shbg)"
        stroke="url(#shgold)"
        strokeWidth="4"
        filter="url(#shd)"
      />
      {/* Crown at top */}
      <path
        d="M28 28 L28 18 L37 26 L45 14 L53 26 L62 18 L62 28 L59 34 L31 34 Z"
        fill="url(#shgold)"
        stroke="#78350f"
        strokeWidth="1"
      />
      {/* T letter */}
      <rect x="34" y="48" width="22" height="7"  rx="2" fill="url(#shgold)" stroke="#78350f" strokeWidth="0.8"/>
      <rect x="42" y="55" width="6"  height="26" rx="2" fill="url(#shgold)" stroke="#78350f" strokeWidth="0.8"/>
      {/* Arrows going into shield — matches the image detail */}
      <line x1="70" y1="2"  x2="60" y2="18" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
      <line x1="80" y1="8"  x2="68" y2="22" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
      <polygon points="70,2  67,8  73,6"  fill="#9ca3af"/>
      <polygon points="80,8  77,14 83,12" fill="#9ca3af"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   HOME PAGE — pixel-perfect match to reference image
═══════════════════════════════════════════════════════════ */
export default function Home() {
  const countdown = useCountdown(EVENT_CONFIG.eventDate);

  return (
    <div className="home-root">

      {/* ══ LAYER 1 — BACKGROUND IMAGE ═══════════════════ */}
      <div className="hero-bg-wrap" aria-hidden="true">
        <div className="hero-bg-img" />
        {/* Top vignette for nav, bottom for countdown readability */}
        <div className="hero-vignette" />
      </div>

      {/* ══ LAYER 2 — ALL HERO UI ════════════════════════ */}
      <div className="hero-ui">

        {/* ── LOGO BLOCK ─────────────────────────────── */}
        <motion.div
          className="logo-block"
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0,   scale: 1   }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="logo-row">
            {/* Stone-block 3D text — Lilita One font with heavy CSS extrusion */}
            <h1 className="logo-stone" aria-label="TECHXTREAME">TECHXTREAME</h1>
            <ShieldT />
          </div>
        </motion.div>

        {/* ── BUTTONS + DEADLINE ─────────────────────── */}
        <motion.div
          className="actions-block"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1   }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        >
          {/* GREEN pill — REGISTER NOW */}
          <a
            href={EVENT_CONFIG.registrationUrl}
            id="btn-register"
            className="btn-pill btn-pill--green"
            aria-label="Register Now"
          >
            <span className="btn-pill__shine" aria-hidden="true" />
            <span className="btn-pill__text">REGISTER NOW</span>
          </a>

          {/* Deadline text */}
          <p className="deadline-txt" role="note">
            LAST DATE TO REGISTER:&nbsp;<strong>{EVENT_CONFIG.registrationDeadline}</strong>
          </p>

          {/* BLUE rect — View Problem Statement */}
          <Link
            to="/problem-statement"
            id="btn-ps"
            className="btn-rect btn-rect--blue"
          >
            <span className="btn-rect__shine" aria-hidden="true" />
            <span className="btn-rect__text">VIEW PROBLEM STATEMENT</span>
          </Link>

          {/* RED rect — Login */}
          <Link
            to="/login"
            id="btn-login"
            className="btn-rect btn-rect--red"
          >
            <span className="btn-rect__shine" aria-hidden="true" />
            <span className="btn-rect__text">LOGIN</span>
          </Link>
        </motion.div>

        {/* ── COUNTDOWN ──────────────────────────────── */}
        <motion.div
          className="countdown-block"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0  }}
          transition={{ duration: 0.7, delay: 0.55, ease: 'easeOut' }}
          role="timer"
          aria-label="Event countdown"
        >
          {countdown.expired ? (
            <div className="cd-expired">🏆 THE HEIST HAS BEGUN!</div>
          ) : (
            <div className="countdown-row">
              <CountdownPanel value={countdown.days}    label="DAYS"    />
              <CountdownPanel value={countdown.hours}   label="HOURS"   />
              <CountdownPanel value={countdown.minutes} label="MINUTES" />
              <CountdownPanel value={countdown.seconds} label="SECONDS" isSeconds />
            </div>
          )}
        </motion.div>

      </div>

      {/* ══ BELOW-FOLD ═══════════════════════════════════ */}
      <section className="below-hero" aria-label="About">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-header">
              <h2 className="section-title">WHAT IS THE HEIST?</h2>
              <div className="section-divider" />
            </div>
            <div className="about-cards">
              {[
                { icon: '🏆', title: 'THE MISSION',   desc: 'Crack the most challenging problems in tech. Compete, collaborate and conquer in a heist-themed engineering showdown.' },
                { icon: '⚡', title: 'THE CHALLENGE', desc: 'From algorithms to AI, system design to cybersecurity — master every domain and emerge as the ultimate tech thief.' },
                { icon: '💰', title: 'THE REWARD',    desc: 'Cash prizes, certificates, internship opportunities and the glory of breaking the code and taking the gold.' },
              ].map(c => (
                <motion.div key={c.title} className="about-card wood-card"
                  whileHover={{ y: -8, transition: { duration: 0.28 } }}>
                  <div className="about-card__icon">{c.icon}</div>
                  <h3 className="about-card__title">{c.title}</h3>
                  <p className="about-card__desc">{c.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="stats-band" aria-label="Statistics">
        <div className="container">
          <div className="stats-grid">
            {[
              { value: '500+', label: 'PARTICIPANTS' },
              { value: '50+',  label: 'COLLEGES'     },
              { value: '6',    label: 'TRACKS'       },
              { value: '₹1L+', label: 'IN PRIZES'   },
            ].map(s => (
              <motion.div key={s.label} className="stat-item"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}>
                <div className="stat-value text-gold-glow">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" aria-label="Register CTA">
        <div className="container">
          <motion.div className="cta-inner"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}>
            <h2 className="cta-title">READY TO EXECUTE THE HEIST?</h2>
            <p className="cta-desc">
              Register before <strong>{EVENT_CONFIG.registrationDeadline}</strong> and
              secure your spot in the most thrilling tech event of the year.
            </p>
            <div className="cta-buttons">
              <a href={EVENT_CONFIG.registrationUrl} className="btn-pill btn-pill--green cta-pill">
                <span className="btn-pill__shine" aria-hidden="true" />
                <span className="btn-pill__text">⚔️ REGISTER NOW</span>
              </a>
              <Link to="/schedule" className="btn-rect btn-rect--blue cta-rect">
                <span className="btn-rect__shine" aria-hidden="true" />
                <span className="btn-rect__text">📅 VIEW SCHEDULE</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
