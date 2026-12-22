import React from 'react';
import { Play } from 'lucide-react';

export function MoleculeVideoThumbnail({ duration = '20:14', onPlay }) {
  return (
    <div
      onClick={onPlay}
      className="relative overflow-hidden btn-press select-none"
      style={{
        width: '100%',
        aspectRatio: '16 / 9',
        borderRadius: 14,
        background:
          'radial-gradient(circle at 62% 35%, #51B87D 0%, #1F5B3C 38%, #071E12 88%)',
      }}
    >
      {/* Volumetric light rays */}
      <svg
        viewBox="0 0 400 225"
        style={{ width: '100%', height: '100%', display: 'block' }}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="atomGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#D7FFE6" />
            <stop offset="45%" stopColor="#5CCB8F" />
            <stop offset="100%" stopColor="#143D28" />
          </radialGradient>
          <radialGradient id="atomDark" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#94ECC0" />
            <stop offset="55%" stopColor="#266444" />
            <stop offset="100%" stopColor="#091E13" />
          </radialGradient>
          <linearGradient id="ray1" x1="0.8" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#B8F7D4" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#143D28" stopOpacity="0" />
          </linearGradient>
        </defs>

        <polygon points="240,-10 380,-10 180,235 60,235" fill="url(#ray1)" />
        <polygon points="310,-10 410,-10 280,235 190,235" fill="url(#ray1)" opacity="0.65" />

        {/* Molecular bonds */}
        <g stroke="#8CE8B7" strokeOpacity="0.72" strokeWidth="6" strokeLinecap="round">
          <line x1="115" y1="120" x2="178" y2="95" />
          <line x1="178" y1="95" x2="232" y2="132" />
          <line x1="232" y1="132" x2="294" y2="98" />
          <line x1="178" y1="95" x2="195" y2="45" />
          <line x1="232" y1="132" x2="220" y2="188" />
          <line x1="115" y1="120" x2="72" y2="82" />
          <line x1="115" y1="120" x2="88" y2="168" />
          <line x1="294" y1="98" x2="335" y2="134" />
          <line x1="294" y1="98" x2="322" y2="55" />
        </g>

        {/* Blurred background spheres */}
        <circle cx="52" cy="180" r="18" fill="#1C5236" opacity="0.55" />
        <circle cx="358" cy="48" r="14" fill="#328359" opacity="0.5" />
        <circle cx="350" cy="185" r="22" fill="#16422B" opacity="0.6" />

        {/* Molecular spheres */}
        <circle cx="72" cy="82" r="14" fill="url(#atomDark)" />
        <circle cx="88" cy="168" r="13" fill="url(#atomDark)" />
        <circle cx="115" cy="120" r="22" fill="url(#atomGlow)" />
        <circle cx="195" cy="45" r="14" fill="url(#atomDark)" />
        <circle cx="178" cy="95" r="25" fill="url(#atomGlow)" />
        <circle cx="220" cy="188" r="15" fill="url(#atomDark)" />
        <circle cx="232" cy="132" r="23" fill="url(#atomGlow)" />
        <circle cx="294" cy="98" r="19" fill="url(#atomGlow)" />
        <circle cx="322" cy="55" r="12" fill="url(#atomDark)" />
        <circle cx="335" cy="134" r="13" fill="url(#atomDark)" />
      </svg>

      {/* Center play button */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 48,
          height: 48,
          borderRadius: '9999px',
          backgroundColor: 'rgba(18, 35, 27, 0.72)',
          backdropFilter: 'blur(6px)',
          border: '1.5px solid rgba(255,255,255,0.28)',
          boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
        }}
      >
        <Play size={19} fill="#FFFFFF" color="#FFFFFF" style={{ marginLeft: 2 }} />
      </div>

      {/* Duration badge */}
      <span
        style={{
          position: 'absolute',
          right: 10,
          bottom: 10,
          backgroundColor: 'rgba(12, 22, 17, 0.85)',
          color: '#FFFFFF',
          fontSize: 11,
          fontWeight: 600,
          padding: '3px 7px',
          borderRadius: 6,
          letterSpacing: '0.02em',
        }}
      >
        {duration}
      </span>
    </div>
  );
}

export function WhiteboardIllustration() {
  return (
    <div
      className="relative overflow-hidden select-none"
      style={{
        width: '100%',
        aspectRatio: '16 / 10',
        borderRadius: 14,
        background: 'linear-gradient(125deg, #DDE3E8 0%, #EFF2F4 48%, #DCE2E6 100%)',
        border: '1px solid rgba(24,30,26,0.08)',
      }}
    >
      <svg
        viewBox="0 0 420 260"
        style={{ width: '100%', height: '100%', display: 'block' }}
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Classroom wall & window light */}
        <rect x="0" y="0" width="420" height="260" fill="#E6E1D5" />
        <rect x="0" y="18" width="48" height="205" fill="#F8F6EE" opacity="0.7" />

        {/* Whiteboard frame */}
        <rect x="44" y="20" width="366" height="196" rx="4" fill="#F5F7F9" stroke="#C5C9CC" strokeWidth="4" />
        {/* Glare */}
        <polygon points="46,22 140,22 92,214 46,214" fill="#FFFFFF" opacity="0.55" />

        {/* Handwritten blue physics diagrams */}
        <g stroke="#396694" fill="none" strokeWidth="1.4" opacity="0.86">
          {/* Diagram 1: Circular orbit & field lines */}
          <ellipse cx="115" cy="95" rx="34" ry="20" />
          <ellipse cx="115" cy="95" rx="22" ry="12" strokeDasharray="3 2" />
          <line x1="72" y1="95" x2="158" y2="95" />
          <line x1="115" y1="62" x2="115" y2="128" />

          {/* Diagram 2: Torus / Potential well */}
          <ellipse cx="222" cy="84" rx="42" ry="22" />
          <ellipse cx="222" cy="84" rx="18" ry="8" />
          <path d="M180,84 C180,104 264,104 264,84" />
          <path d="M222,52 L222,120" strokeDasharray="2 3" />

          {/* Diagram 3: Dipole field */}
          <circle cx="332" cy="85" r="24" />
          <path d="M300,66 C322,42 342,42 364,66" />
          <path d="M300,104 C322,128 342,128 364,104" />
          <line x1="294" y1="85" x2="372" y2="85" />

          {/* Lower row: Step 1-3 Vector mechanics */}
          <path d="M88,188 L88,145 M88,188 L138,188" />
          <path d="M88,188 L128,154" strokeWidth="1.8" />
          <path d="M98,176 Q106,176 108,188" />

          <circle cx="222" cy="168" r="22" />
          <line x1="194" y1="168" x2="250" y2="168" />
          <line x1="222" y1="140" x2="222" y2="196" />
          <path d="M222,168 L244,150" strokeWidth="1.8" />

          <path d="M306,192 L306,144 M306,192 L366,192" />
          <path d="M306,192 L348,154" strokeWidth="1.8" />
          <path d="M322,178 C332,168 340,174 344,192" strokeDasharray="3 2" />
        </g>

        {/* Faint equation lines */}
        <g fill="#456E96" opacity="0.65">
          <rect x="76" y="42" width="46" height="2.2" rx="1" />
          <rect x="188" y="40" width="60" height="2.2" rx="1" />
          <rect x="304" y="42" width="52" height="2.2" rx="1" />
          <rect x="148" y="152" width="32" height="2" rx="1" />
          <rect x="148" y="160" width="24" height="2" rx="1" />
          <rect x="260" y="152" width="28" height="2" rx="1" />
          <rect x="260" y="160" width="36" height="2" rx="1" />
        </g>

        {/* Wooden desk & small plant in foreground left */}
        <rect x="0" y="220" width="420" height="40" fill="#BA9364" />
        <rect x="44" y="214" width="366" height="8" fill="#B5BBC0" />
        <path d="M24,225 L48,225 L44,254 L28,254 Z" fill="#D9D5C9" />
        <g fill="#45784B">
          <ellipse cx="26" cy="212" rx="9" ry="5" transform="rotate(-30 26 212)" />
          <ellipse cx="44" cy="210" rx="10" ry="5" transform="rotate(28 44 210)" />
          <ellipse cx="36" cy="202" rx="6" ry="11" />
        </g>
      </svg>
    </div>
  );
}
