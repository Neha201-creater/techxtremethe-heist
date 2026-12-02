import { motion } from 'framer-motion';
import { EVENT_CONFIG } from '../config/eventConfig';
import './PageCommon.css';

const tagColors: Record<string, string> = {
  KICKOFF:    '#f5a623',
  CEREMONY:   '#a855f7',
  WORKSHOP:   '#3b82f6',
  'ROUND 1':  '#ef4444',
  'ROUND 2':  '#ef4444',
  'ROUND 3':  '#ef4444',
  RESULTS:    '#22c55e',
  NETWORKING: '#f5a623',
  SHOWCASE:   '#e879a0',
  JUDGING:    '#3b82f6',
  FINALE:     '#ffd166',
};

export default function Schedule() {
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
            <div className="page-badge">📅 EVENT TIMELINE</div>
            <h1 className="section-title">HEIST SCHEDULE</h1>
            <p className="section-subtitle">The Plan. The Execution. The Escape.</p>
            <div className="section-divider" />
          </div>

          <div className="schedule-wrapper">
            {EVENT_CONFIG.schedule.map((day, dayIdx) => (
              <div key={day.date} className="schedule-day">
                {/* Day header */}
                <motion.div
                  className="day-header"
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: dayIdx * 0.1 }}
                >
                  <div className="day-badge">DAY {dayIdx + 1}</div>
                  <h2 className="day-date">{day.date}</h2>
                </motion.div>

                {/* Timeline events */}
                <div className="timeline">
                  {day.events.map((event, evIdx) => (
                    <motion.div
                      key={event.title}
                      className="timeline-item"
                      initial={{ opacity: 0, x: evIdx % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: evIdx * 0.08 }}
                    >
                      <div className="timeline-dot" style={{ background: tagColors[event.tag] || '#f5a623' }} />
                      <div className="timeline-card wood-card">
                        <div className="timeline-top">
                          <span className="timeline-time">⏰ {event.time}</span>
                          <span
                            className="timeline-tag"
                            style={{
                              color: tagColors[event.tag] || '#f5a623',
                              borderColor: tagColors[event.tag] || '#f5a623',
                            }}
                          >
                            {event.tag}
                          </span>
                        </div>
                        <h3 className="timeline-title">{event.title}</h3>
                        <p className="timeline-desc">{event.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
