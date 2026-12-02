import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Share2, MessageCircle, Link2, Video, Send } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import './PageCommon.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim())    e.name    = 'Name is required.';
    if (!form.email.trim())   e.email   = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.subject.trim()) e.subject = 'Subject is required.';
    if (!form.message.trim()) e.message = 'Message is required.';
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  const handleChange = (field: string, value: string) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => { const n = { ...e }; delete n[field]; return n; });
  };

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
            <div className="page-badge">📡 COMMUNICATIONS</div>
            <h1 className="section-title">CONTACT US</h1>
            <p className="section-subtitle">Send Intel. We'll Get Back To You.</p>
            <div className="section-divider" />
          </div>

          <div className="contact-grid">
            {/* Left — Info Panel */}
            <div className="contact-info">
              <div className="contact-info-card wood-card">
                <h2 className="contact-info-title">GET IN TOUCH</h2>
                <div className="contact-items">
                  <div className="contact-item">
                    <Mail size={18} style={{ color: 'var(--color-gold)' }} />
                    <div>
                      <div className="ci-label">EMAIL</div>
                      <a href={`mailto:${EVENT_CONFIG.contactEmail}`} className="ci-value">{EVENT_CONFIG.contactEmail}</a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <Phone size={18} style={{ color: 'var(--color-gold)' }} />
                    <div>
                      <div className="ci-label">PHONE</div>
                      <a href={`tel:${EVENT_CONFIG.contactPhone}`} className="ci-value">{EVENT_CONFIG.contactPhone}</a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <MapPin size={18} style={{ color: 'var(--color-gold)' }} />
                    <div>
                      <div className="ci-label">VENUE</div>
                      <div className="ci-value">{EVENT_CONFIG.venue}</div>
                      <div className="ci-sub">{EVENT_CONFIG.collegeName}</div>
                      <div className="ci-sub">{EVENT_CONFIG.city}</div>
                    </div>
                  </div>
                </div>

                <h3 className="contact-org-title">ORGANIZING TEAM</h3>
                {EVENT_CONFIG.organizers.map((org) => (
                  <div key={org.name} className="organizer-card">
                    <div className="org-avatar">
                      {org.name.charAt(1) || 'O'}
                    </div>
                    <div>
                      <div className="org-name">{org.name}</div>
                      <div className="org-role">{org.role}</div>
                      <a href={`mailto:${org.email}`} className="org-contact">{org.email}</a>
                    </div>
                  </div>
                ))}

                <h3 className="contact-org-title" style={{ marginTop: '1.5rem' }}>FOLLOW US</h3>
                <div className="social-links">
                  <a href={EVENT_CONFIG.social.instagram} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                    <Share2 size={20} />
                  </a>
                  <a href={EVENT_CONFIG.social.twitter} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
                    <MessageCircle size={20} />
                  </a>
                  <a href={EVENT_CONFIG.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                    <Link2 size={20} />
                  </a>
                  <a href={EVENT_CONFIG.social.youtube} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="YouTube">
                    <Video size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right — Contact Form */}
            <div className="contact-form-wrap">
              <div className="contact-form-card wood-card">
                {submitted ? (
                  <motion.div
                    className="form-success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="form-success-icon">✅</div>
                    <h3>Message Sent!</h3>
                    <p>We've received your intel. Our team will get back to you soon.</p>
                    <button
                      className="btn-gaming btn-gold form-btn"
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    >
                      SEND ANOTHER
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="contact-form">
                    <h2 className="form-title">SEND A MESSAGE</h2>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="contact-name">YOUR NAME *</label>
                        <input
                          id="contact-name"
                          type="text"
                          className={`form-input ${errors.name ? 'form-input-error' : ''}`}
                          placeholder="[YOUR NAME]"
                          value={form.name}
                          onChange={e => handleChange('name', e.target.value)}
                          autoComplete="name"
                        />
                        {errors.name && <span className="form-error">{errors.name}</span>}
                      </div>
                      <div className="form-group">
                        <label htmlFor="contact-email">EMAIL ADDRESS *</label>
                        <input
                          id="contact-email"
                          type="email"
                          className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                          placeholder="[YOUR EMAIL]"
                          value={form.email}
                          onChange={e => handleChange('email', e.target.value)}
                          autoComplete="email"
                        />
                        {errors.email && <span className="form-error">{errors.email}</span>}
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-subject">SUBJECT *</label>
                      <input
                        id="contact-subject"
                        type="text"
                        className={`form-input ${errors.subject ? 'form-input-error' : ''}`}
                        placeholder="[SUBJECT]"
                        value={form.subject}
                        onChange={e => handleChange('subject', e.target.value)}
                      />
                      {errors.subject && <span className="form-error">{errors.subject}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-message">MESSAGE *</label>
                      <textarea
                        id="contact-message"
                        className={`form-input form-textarea ${errors.message ? 'form-input-error' : ''}`}
                        placeholder="[YOUR MESSAGE]"
                        value={form.message}
                        onChange={e => handleChange('message', e.target.value)}
                        rows={5}
                      />
                      {errors.message && <span className="form-error">{errors.message}</span>}
                    </div>
                    <button type="submit" id="contact-submit" className="btn-gaming btn-green form-btn">
                      <Send size={16} /> SEND MESSAGE
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
