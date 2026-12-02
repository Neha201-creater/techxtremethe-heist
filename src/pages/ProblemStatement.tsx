import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Download, ExternalLink } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import './PageCommon.css';

const DIFFICULTY_COLOR: Record<string, string> = {
  Easy:   '#22c55e',
  Medium: '#f5a623',
  Hard:   '#ef4444',
  Expert: '#a855f7',
};

export default function ProblemStatement() {
  const [expanded, setExpanded] = useState<string | null>(null);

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
            <div className="page-badge">📜 THE TARGETS</div>
            <h1 className="section-title">PROBLEM STATEMENTS</h1>
            <p className="section-subtitle">Choose Your Heist. Plan Your Attack.</p>
            <div className="section-divider" />
          </div>

          <div className="ps-grid">
            {EVENT_CONFIG.problemStatements.map((ps, idx) => (
              <motion.div
                key={ps.id}
                className={`ps-card wood-card ${expanded === ps.id ? 'ps-card-expanded' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                layout
              >
                <div className="ps-header" onClick={() => setExpanded(expanded === ps.id ? null : ps.id)}>
                  <div className="ps-left">
                    <span className="ps-id">{ps.id}</span>
                    <div>
                      <h3 className="ps-title">{ps.title}</h3>
                      <div className="ps-meta">
                        <span className="ps-category">{ps.category}</span>
                        <span
                          className="ps-difficulty"
                          style={{ color: DIFFICULTY_COLOR[ps.difficulty] || '#f5a623', borderColor: DIFFICULTY_COLOR[ps.difficulty] || '#f5a623' }}
                        >
                          {ps.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expanded === ps.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </div>

                <AnimatePresence>
                  {expanded === ps.id && (
                    <motion.div
                      className="ps-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <p className="ps-desc">{ps.description}</p>
                      <div className="ps-tags">
                        {ps.tags.map(tag => (
                          <span key={tag} className="ps-tag">{tag}</span>
                        ))}
                      </div>
                      <div className="ps-actions">
                        <a
                          href={EVENT_CONFIG.problemStatementUrl}
                          className="btn-gaming btn-blue ps-btn"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download size={14} /> DOWNLOAD PDF
                        </a>
                        <a
                          href={EVENT_CONFIG.problemStatementUrl}
                          className="btn-gaming btn-green ps-btn"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={14} /> VIEW ONLINE
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
