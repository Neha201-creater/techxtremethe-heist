import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import './PageCommon.css';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '800px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-header" style={{ marginTop: '2rem' }}>
            <div className="page-badge">❓ INTEL BRIEFING</div>
            <h1 className="section-title">FREQUENTLY ASKED</h1>
            <p className="section-subtitle">Everything You Need To Know Before The Heist</p>
            <div className="section-divider" />
          </div>

          <div className="faq-list">
            {EVENT_CONFIG.faq.map((item, idx) => (
              <motion.div
                key={idx}
                className="faq-item wood-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
              >
                <button
                  className="faq-question"
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  aria-expanded={openIdx === idx}
                  id={`faq-btn-${idx}`}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span className="faq-num">0{idx + 1}</span>
                  <span className="faq-q-text">{item.q}</span>
                  <motion.span
                    animate={{ rotate: openIdx === idx ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }}
                  >
                    <ChevronDown size={20} />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {openIdx === idx && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      className="faq-answer"
                      role="region"
                      aria-labelledby={`faq-btn-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <p>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="faq-footer wood-card"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p>Still have questions? Reach out to us at</p>
            <a href={`mailto:${EVENT_CONFIG.contactEmail}`} className="faq-email">
              {EVENT_CONFIG.contactEmail}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
