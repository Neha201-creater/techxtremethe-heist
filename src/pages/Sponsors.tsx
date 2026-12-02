import { motion } from 'framer-motion';
import { EVENT_CONFIG } from '../config/eventConfig';
import './PageCommon.css';

const TIER_CONFIG = {
  title:     { label: '👑 PLATINUM',   color: '#e5c77a', border: '#d4af37', glow: 'rgba(212,175,55,0.4)' },
  gold:      { label: '🥇 GOLD',       color: '#f5a623', border: '#c47c0a', glow: 'rgba(245,166,35,0.3)' },
  silver:    { label: '🥈 SILVER',     color: '#c0c0c0', border: '#888',    glow: 'rgba(192,192,192,0.2)' },
  community: { label: '🤝 COMMUNITY',  color: '#a855f7', border: '#7c3aed', glow: 'rgba(168,85,247,0.2)' },
};

function SponsorLogo({ name, color, border, glow }: { name: string; color: string; border: string; glow: string }) {
  return (
    <motion.div
      className="sponsor-logo-box"
      style={{ borderColor: border, boxShadow: `0 0 20px ${glow}, 0 4px 20px rgba(0,0,0,0.5)` }}
      whileHover={{ y: -6, boxShadow: `0 0 40px ${glow}, 0 8px 30px rgba(0,0,0,0.6)`, transition: { duration: 0.3 } }}
    >
      <div className="sponsor-placeholder" style={{ color }}>
        <span className="sponsor-icon">🏢</span>
        <span className="sponsor-name">{name}</span>
        <span className="sponsor-coming">YOUR LOGO</span>
      </div>
    </motion.div>
  );
}

export default function Sponsors() {
  const tiers = Object.entries(TIER_CONFIG) as [keyof typeof TIER_CONFIG, (typeof TIER_CONFIG)[keyof typeof TIER_CONFIG]][];

  return (
    <div className="page-wrapper">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-header" style={{ marginTop: '2rem' }}>
            <div className="page-badge">⭐ PARTNERSHIPS</div>
            <h1 className="section-title">OUR SPONSORS</h1>
            <p className="section-subtitle">The Allies Who Make The Heist Possible</p>
            <div className="section-divider" />
          </div>

          <div className="sponsors-wrapper">
            {tiers.map(([key, tier]) => {
              const names = EVENT_CONFIG.sponsors[key] as string[];
              const size = key === 'title' ? 'large' : key === 'gold' ? 'medium' : 'small';

              return (
                <motion.div
                  key={key}
                  className="sponsor-tier"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="tier-label" style={{ color: tier.color, borderColor: tier.border }}>
                    {tier.label}
                  </div>
                  <div className={`sponsor-grid sponsor-grid-${size}`}>
                    {names.map((name) => (
                      <SponsorLogo key={name} name={name} color={tier.color} border={tier.border} glow={tier.glow} />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Become a sponsor CTA */}
          <motion.div
            className="sponsor-cta wood-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="sponsor-cta-title">WANT TO SPONSOR TECHXTREAME?</h3>
            <p className="sponsor-cta-desc">
              Join forces with the most exciting tech event of the year. Reach hundreds of talented students and industry professionals.
            </p>
            <a href={`mailto:${EVENT_CONFIG.contactEmail}`} className="btn-gaming btn-gold sponsor-cta-btn">
              📧 GET IN TOUCH
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
