import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import './PageCommon.css';

export default function Login() {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [errors, setErrors]   = useState<Record<string, string>>({});
  const [showPass, setShowPass] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password) e.password = 'Password is required.';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters.';
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    alert('Login functionality to be connected to backend.');
  };

  const handleChange = (field: string, value: string) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => { const n = { ...e }; delete n[field]; return n; });
  };

  return (
    <div className="page-wrapper auth-page">
      <div className="container" style={{ maxWidth: '480px' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5 }}
        >
          <div className="auth-card wood-card">
            {/* Crown logo */}
            <div className="auth-logo-wrap">
              <svg width="50" height="38" viewBox="0 0 80 60" fill="none">
                <polygon points="8,55 8,18 24,34 40,8 56,34 72,18 72,55" fill="url(#al)" stroke="#c47c0a" strokeWidth="2"/>
                <circle cx="40" cy="8" r="6" fill="#ffd166"/>
                <circle cx="8"  cy="18" r="5" fill="#ffd166"/>
                <circle cx="72" cy="18" r="5" fill="#ffd166"/>
                <rect x="6" y="52" width="68" height="8" rx="2" fill="#c47c0a"/>
                <defs>
                  <linearGradient id="al" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"  stopColor="#ffd166"/>
                    <stop offset="50%" stopColor="#f5a623"/>
                    <stop offset="100%" stopColor="#c47c0a"/>
                  </linearGradient>
                </defs>
              </svg>
              <div className="auth-event-name">TECHXTREAME</div>
              <div className="auth-event-sub">— THE HEIST —</div>
            </div>

            <h1 className="auth-title">PARTICIPANT LOGIN</h1>

            <form onSubmit={handleSubmit} noValidate className="auth-form">
              <div className="form-group">
                <label htmlFor="login-email">EMAIL ADDRESS</label>
                <div className="input-wrap">
                  <User size={16} className="input-icon" />
                  <input
                    id="login-email"
                    type="email"
                    className={`form-input input-padded ${errors.email ? 'form-input-error' : ''}`}
                    placeholder="[YOUR EMAIL]"
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    autoComplete="email"
                  />
                </div>
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="login-password">PASSWORD</label>
                <div className="input-wrap">
                  <Lock size={16} className="input-icon" />
                  <input
                    id="login-password"
                    type={showPass ? 'text' : 'password'}
                    className={`form-input input-padded input-padded-right ${errors.password ? 'form-input-error' : ''}`}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => handleChange('password', e.target.value)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="pass-toggle"
                    onClick={() => setShowPass(s => !s)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              <div className="auth-row">
                <label className="checkbox-label">
                  <input type="checkbox" id="remember-me" /> Remember me
                </label>
                <a href="#" className="auth-link">Forgot password?</a>
              </div>

              <button type="submit" id="login-submit" className="btn-gaming btn-green form-btn" style={{ width: '100%', padding: '14px' }}>
                🔐 LOGIN
              </button>
            </form>

            <div className="auth-footer">
              <p>Don't have an account?{' '}
                <Link to="/register" className="auth-link">Register here</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
