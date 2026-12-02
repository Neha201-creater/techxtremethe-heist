import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, Mail, Phone, Users, ChevronRight } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import './PageCommon.css';

interface RegForm {
  name: string; email: string; phone: string; college: string;
  year: string; branch: string; teamName: string; teamSize: string;
  event: string; experience: string;
}

const INITIAL: RegForm = {
  name: '', email: '', phone: '', college: '', year: '', branch: '',
  teamName: '', teamSize: '1', event: '', experience: '',
};

export default function Register() {
  const [form, setForm]     = useState<RegForm>(INITIAL);
  const [errors, setErrors] = useState<Partial<RegForm>>({});
  const [step, setStep]     = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const required = ['name', 'email', 'phone', 'college', 'year', 'branch', 'teamName', 'event'] as const;

  const validate = (currentStep: number) => {
    const e: Partial<RegForm> = {};
    if (currentStep === 1) {
      if (!form.name.trim())     e.name    = 'Full name is required.';
      if (!form.email.trim())    e.email   = 'Email is required.';
      else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
      if (!form.phone.trim())    e.phone   = 'Phone is required.';
      if (!form.college.trim())  e.college = 'College name is required.';
      if (!form.year)            e.year    = 'Year is required.';
      if (!form.branch.trim())   e.branch  = 'Branch is required.';
    }
    if (currentStep === 2) {
      if (!form.teamName.trim()) e.teamName = 'Team name is required.';
      if (!form.event)           e.event    = 'Please select an event.';
    }
    return e;
  };

  const nextStep = () => {
    const errs = validate(step);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStep(2);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(2);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  };

  const handleChange = (field: keyof RegForm, value: string) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => { const n = { ...e }; delete n[field]; return n; });
  };

  if (submitted) return (
    <div className="page-wrapper auth-page">
      <div className="container" style={{ maxWidth: '540px' }}>
        <motion.div className="auth-card wood-card success-card"
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <div className="form-success-icon">🏆</div>
          <h2 className="form-success-title">REGISTRATION SUCCESSFUL!</h2>
          <p className="form-success-desc">
            Welcome to TECHXTREAME — THE HEIST, <strong>{form.name}</strong>!<br />
            Your registration has been received. Check your email at <strong>{form.email}</strong> for confirmation.
          </p>
          <div className="reg-ref">REF: TXH-{Math.random().toString(36).substring(2, 8).toUpperCase()}</div>
          <Link to="/" id="reg-home-btn" className="btn-gaming btn-green form-btn" style={{ marginTop: '1rem', display: 'inline-flex', padding: '12px 28px' }}>
            ← BACK TO HOME
          </Link>
        </motion.div>
      </div>
    </div>
  );

  return (
    <div className="page-wrapper auth-page">
      <div className="container" style={{ maxWidth: '640px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.5 }}
        >
          <div className="auth-card wood-card">
            <div className="auth-logo-wrap">
              <div className="auth-event-name">TECHXTREAME</div>
              <div className="auth-event-sub">— THE HEIST — REGISTRATION</div>
            </div>

            {/* Step indicator */}
            <div className="step-indicator">
              {[1, 2].map(s => (
                <div key={s} className={`step-dot ${step >= s ? 'step-dot-active' : ''}`}>
                  <span>{s}</span>
                </div>
              ))}
              <div className="step-line" />
            </div>
            <div className="step-labels">
              <span className={step === 1 ? 'step-label-active' : ''}>Personal Info</span>
              <span className={step === 2 ? 'step-label-active' : ''}>Event Details</span>
            </div>

            <h1 className="auth-title" style={{ fontSize: '1.2rem' }}>
              {step === 1 ? '👤 PERSONAL INFORMATION' : '⚔️ EVENT DETAILS'}
            </h1>

            <form onSubmit={step === 1 ? (e) => { e.preventDefault(); nextStep(); } : handleSubmit} noValidate className="auth-form">
              {step === 1 && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="reg-name">FULL NAME *</label>
                      <div className="input-wrap">
                        <User size={14} className="input-icon" />
                        <input id="reg-name" type="text"
                          className={`form-input input-padded ${errors.name ? 'form-input-error' : ''}`}
                          placeholder="[FULL NAME]" value={form.name}
                          onChange={e => handleChange('name', e.target.value)} autoComplete="name"/>
                      </div>
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="reg-email">EMAIL ADDRESS *</label>
                      <div className="input-wrap">
                        <Mail size={14} className="input-icon" />
                        <input id="reg-email" type="email"
                          className={`form-input input-padded ${errors.email ? 'form-input-error' : ''}`}
                          placeholder="[EMAIL]" value={form.email}
                          onChange={e => handleChange('email', e.target.value)} autoComplete="email"/>
                      </div>
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="reg-phone">PHONE NUMBER *</label>
                      <div className="input-wrap">
                        <Phone size={14} className="input-icon" />
                        <input id="reg-phone" type="tel"
                          className={`form-input input-padded ${errors.phone ? 'form-input-error' : ''}`}
                          placeholder="+91 00000 00000" value={form.phone}
                          onChange={e => handleChange('phone', e.target.value)} autoComplete="tel"/>
                      </div>
                      {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="reg-college">COLLEGE NAME *</label>
                      <input id="reg-college" type="text"
                        className={`form-input ${errors.college ? 'form-input-error' : ''}`}
                        placeholder="[COLLEGE NAME]" value={form.college}
                        onChange={e => handleChange('college', e.target.value)}/>
                      {errors.college && <span className="form-error">{errors.college}</span>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="reg-year">YEAR *</label>
                      <select id="reg-year"
                        className={`form-input form-select ${errors.year ? 'form-input-error' : ''}`}
                        value={form.year} onChange={e => handleChange('year', e.target.value)}>
                        <option value="">Select Year</option>
                        {['1st Year', '2nd Year', '3rd Year', '4th Year', 'PG'].map(y => <option key={y} value={y}>{y}</option>)}
                      </select>
                      {errors.year && <span className="form-error">{errors.year}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="reg-branch">BRANCH *</label>
                      <input id="reg-branch" type="text"
                        className={`form-input ${errors.branch ? 'form-input-error' : ''}`}
                        placeholder="CSE / IT / ECE..." value={form.branch}
                        onChange={e => handleChange('branch', e.target.value)}/>
                      {errors.branch && <span className="form-error">{errors.branch}</span>}
                    </div>
                  </div>
                  <button type="submit" id="reg-next-btn" className="btn-gaming btn-green form-btn" style={{ width: '100%', padding: '14px' }}>
                    NEXT STEP <ChevronRight size={16} />
                  </button>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="reg-team">TEAM NAME *</label>
                      <div className="input-wrap">
                        <Users size={14} className="input-icon" />
                        <input id="reg-team" type="text"
                          className={`form-input input-padded ${errors.teamName ? 'form-input-error' : ''}`}
                          placeholder="[TEAM NAME]" value={form.teamName}
                          onChange={e => handleChange('teamName', e.target.value)}/>
                      </div>
                      {errors.teamName && <span className="form-error">{errors.teamName}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="reg-team-size">TEAM SIZE</label>
                      <select id="reg-team-size" className="form-input form-select"
                        value={form.teamSize} onChange={e => handleChange('teamSize', e.target.value)}>
                        {['1', '2', '3', '4'].map(n => <option key={n} value={n}>{n} member{n !== '1' ? 's' : ''}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="reg-event">SELECT EVENT *</label>
                    <select id="reg-event"
                      className={`form-input form-select ${errors.event ? 'form-input-error' : ''}`}
                      value={form.event} onChange={e => handleChange('event', e.target.value)}>
                      <option value="">Choose an event...</option>
                      {EVENT_CONFIG.problemStatements.map(ps => (
                        <option key={ps.id} value={ps.id}>{ps.id} — {ps.title}</option>
                      ))}
                    </select>
                    {errors.event && <span className="form-error">{errors.event}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="reg-exp">RELEVANT EXPERIENCE <span style={{ color: 'var(--color-text-muted)' }}>(optional)</span></label>
                    <textarea id="reg-exp" className="form-input form-textarea" rows={3}
                      placeholder="Briefly describe your tech experience, skills, or past projects..."
                      value={form.experience} onChange={e => handleChange('experience', e.target.value)}/>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button type="button" id="reg-back-btn" className="btn-gaming btn-blue form-btn" style={{ padding: '14px 20px' }} onClick={() => setStep(1)}>
                      ← BACK
                    </button>
                    <button type="submit" id="reg-submit-btn" className="btn-gaming btn-green form-btn" style={{ flex: 1, padding: '14px' }}>
                      ⚔️ REGISTER NOW
                    </button>
                  </div>
                </>
              )}
            </form>

            <div className="auth-footer">
              <p>Already registered? <Link to="/login" className="auth-link">Login here</Link></p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
