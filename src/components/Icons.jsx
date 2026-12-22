import React from 'react';
import {
  Atom,
  FlaskConical,
  Dna,
  BookOpen,
  Hourglass,
  Flame,
  Trophy,
  Gauge,
  ArrowLeft,
} from 'lucide-react';

export function RegainLogo({ size = 32, darkText = true }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        style={{
          width: size,
          height: size,
          borderRadius: '9999px',
          backgroundColor: 'var(--accent-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(36, 64, 50, 0.16)',
        }}
      >
        <svg
          width={size * 0.56}
          height={size * 0.56}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19.5 4.5C12.2 4.8 6.8 8.7 5.2 15.8C5 16.7 5.8 17.5 6.7 17.3C13.8 15.7 17.7 10.3 19.5 4.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M4.5 19.5C6.8 15.5 10.5 12 15.5 9.2"
            stroke="var(--accent-primary)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span
        className="font-serif-display"
        style={{
          fontSize: '19px',
          fontWeight: 600,
          letterSpacing: '-0.01em',
          color: darkText ? 'var(--ink-primary)' : '#FFFFFF',
        }}
      >
        Regain
      </span>
    </div>
  );
}

export function ThemeTriggerButton({ bgHex, onClick, dark = false }) {
  return (
    <button
      type="button"
      className={`theme-trigger-btn ${dark ? 'theme-trigger-btn--dark' : ''}`}
      onClick={onClick}
      aria-label="Change background color and font style"
      title="Change background color & font style"
    >
      <span
        className="theme-dot-swatch"
        style={{ backgroundColor: bgHex }}
        aria-hidden="true"
      />
      <span>Aa</span>
    </button>
  );
}

export function SqrtIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M3 13H6L9.5 19L13.5 5H21"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 12L19.5 16M19.5 12L15.5 16"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SubjectIcon({ icon, size = 20, color = 'var(--accent-primary)' }) {
  switch (icon) {
    case 'atom':
      return <Atom size={size} color={color} strokeWidth={1.9} />;
    case 'flask':
      return <FlaskConical size={size} color={color} strokeWidth={1.9} />;
    case 'dna':
      return <Dna size={size} color={color} strokeWidth={1.9} />;
    case 'sqrt':
      return <SqrtIcon size={size} color={color} />;
    case 'book':
      return <BookOpen size={size} color={color} strokeWidth={1.9} />;
    default:
      return <Atom size={size} color={color} strokeWidth={1.9} />;
  }
}

export function Avatar({
  src,
  name,
  size = 40,
  status,
  ringColor,
  onClick,
  style = {},
}) {
  const statusColors = {
    studying: '#5CC68E',
    online: '#EAB85D',
    offline: '#C6C2B7',
  };

  const initials = (name || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      onClick={onClick}
      className={onClick ? 'relative shrink-0 btn-press' : 'relative shrink-0'}
      style={{
        width: size,
        height: size,
        borderRadius: '9999px',
        padding: ringColor ? '2px' : 0,
        border: ringColor ? `2px solid ${ringColor}` : 'none',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '9999px',
          overflow: 'hidden',
          backgroundColor: 'var(--bg-cream-deep)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: size * 0.34,
          fontWeight: 600,
          color: 'var(--ink-primary)',
        }}
      >
        {src ? (
          <img
            src={src}
            alt={name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          initials
        )}
      </div>
      {status && (
        <span
          style={{
            position: 'absolute',
            right: -1,
            bottom: -1,
            width: Math.max(10, Math.round(size * 0.27)),
            height: Math.max(10, Math.round(size * 0.27)),
            borderRadius: '9999px',
            backgroundColor: statusColors[status] || '#C6C2B7',
            border: '2px solid var(--bg-card)',
          }}
        />
      )}
    </div>
  );
}

export function BackButton({ onClick, dark = false }) {
  return (
    <button
      onClick={onClick}
      className="btn-press flex items-center justify-center"
      aria-label="Go back"
      style={{
        width: 40,
        height: 40,
        borderRadius: '9999px',
        border: dark ? '1px solid rgba(255,255,255,0.14)' : '1px solid var(--border-subtle)',
        backgroundColor: dark ? 'rgba(255,255,255,0.08)' : 'var(--bg-card)',
        boxShadow: dark ? 'none' : '0 2px 10px rgba(24,30,26,0.06)',
        color: dark ? '#FFFFFF' : 'var(--ink-primary)',
      }}
    >
      <ArrowLeft size={18} strokeWidth={2} />
    </button>
  );
}

export { Hourglass, Flame, Trophy, Gauge };
