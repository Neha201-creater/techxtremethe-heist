import { useEffect, useState } from 'react';

const MESSAGES = [
  'INITIALIZING HEIST...',
  'LOADING ASSETS...',
  'BREACHING SECURITY...',
  'ENTERING THE VAULT...',
  'BREAK THE CODE. TAKE THE GOLD.',
];

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState(MESSAGES[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        const next = Math.min(p + Math.random() * 11 + 4, 100);
        setText(MESSAGES[Math.floor((next / 100) * (MESSAGES.length - 1))]);
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-screen">
      {/* Crown */}
      <svg width="80" height="60" viewBox="0 0 80 62" fill="none">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#fff7cc"/>
            <stop offset="50%"  stopColor="#f5a623"/>
            <stop offset="100%" stopColor="#c47c0a"/>
          </linearGradient>
        </defs>
        <polygon points="8,56 8,18 24,34 40,7 56,34 72,18 72,56" fill="url(#lg)" stroke="#8b5e1a" strokeWidth="1.5"/>
        <circle cx="40" cy="7"  r="6.5" fill="#fff7cc"/>
        <circle cx="8"  cy="18" r="5"   fill="#ffd166"/>
        <circle cx="72" cy="18" r="5"   fill="#ffd166"/>
        <rect x="6" y="53" width="68" height="9" rx="2" fill="#c47c0a" stroke="#8b5e1a" strokeWidth="1"/>
      </svg>

      <div className="loading-logo">TECHXTREME</div>
      <div style={{ fontFamily: 'Cinzel', color: '#a855f7', letterSpacing: '0.3em', fontSize: '0.85rem' }}>
        — THE HEIST —
      </div>

      <div className="loading-bar-wrap">
        <div className="loading-bar-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="loading-text">{text}</div>
    </div>
  );
}
