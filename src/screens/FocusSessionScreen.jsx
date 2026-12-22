import React, { useState } from 'react';
import {
  ChevronDown,
  Wand2,
  Lock,
  LockOpen,
  Pause,
  Play,
  Square,
  Send,
  X,
} from 'lucide-react';
import { Avatar, ThemeTriggerButton } from '../components/Icons';

const AMBIENT_PARTICLES = [
  { top: '34%', left: '54%', size: 4, delay: '0s' },
  { top: '43%', left: '72%', size: 3.5, delay: '1.1s' },
  { top: '53%', left: '30%', size: 4.5, delay: '2.2s' },
  { top: '61%', left: '92%', size: 4, delay: '0.6s' },
  { top: '71%', left: '63%', size: 3, delay: '1.7s' },
  { top: '86%', left: '34%', size: 3.5, delay: '2.7s' },
];

const AI_PRESETS = {
  Physics: [
    'Why does Gauss’s law simplify symmetric charge distributions?',
    'Explain Euler-Lagrange equation intuitively',
  ],
  Chemistry: [
    'How do I quickly distinguish SN1 vs SN2 reactions?',
    'What drives Gibbs free energy spontaneity?',
  ],
  Maths: [
    'Explain Jacobian determinants in multivariable integrals',
    'How do eigenvalues relate to diagonalization?',
  ],
};

function generateStudyReply(question, subjectName) {
  const q = question.toLowerCase();
  if (q.includes('gauss')) {
    return 'Pick a Gaussian surface matching the charge symmetry (sphere for point/spherical, cylinder for line, pillbox for plane). When E is constant and parallel to dA, ∮ E·dA simplifies straight to E·A = Q_enc / ε₀.';
  }
  if (q.includes('lagrange') || q.includes('euler')) {
    return 'Instead of tracking constraint forces like Newton’s F=ma, the Lagrangian L = T − V tracks kinetic minus potential energy. Nature chooses the path that extremizes action: d/dt(∂L/∂q̇) − ∂L/∂q = 0.';
  }
  if (q.includes('sn1') || q.includes('sn2')) {
    return 'SN2 is 1-step concerted backside attack (prefers primary substrates, strong nucleophiles, polar aprotic solvents, inverts stereochemistry). SN1 is 2-step via carbocation intermediate (prefers tertiary substrates, weak nucleophiles, polar protic solvents, racemizes).';
  }
  return `Great ${subjectName} question! Break it into three steps: (1) write down known invariants and boundary conditions, (2) sketch the physical geometry first, and (3) check units at the final step. Want to test a practice problem on this?`;
}

export default function FocusSessionScreen({
  session,
  friends,
  blockedAppsCount,
  onMinimize,
  onTogglePause,
  onToggleStrictMode,
  onEndSession,
  bgHex,
  onOpenThemeModal,
}) {
  const [showAI, setShowAI] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'ai-welcome',
      from: 'ai',
      text: `I’m ready to help with ${session.subjectName}. Ask a quick concept question without breaking your flow.`,
    },
  ]);
  const [aiDraft, setAiDraft] = useState('');
  const [confirmEnd, setConfirmEnd] = useState(false);

  const totalSeconds = session.totalMinutes * 60;
  const elapsedSeconds = Math.max(0, totalSeconds - session.remainingSeconds);
  const progressPct = Math.min(100, Math.round((elapsedSeconds / totalSeconds) * 100));
  const focusedMinutes = Math.floor(elapsedSeconds / 60);

  const minsLeft = Math.floor(session.remainingSeconds / 60);
  const secsLeft = session.remainingSeconds % 60;
  const formattedClock = `${String(minsLeft).padStart(2, '0')}:${String(secsLeft).padStart(2, '0')}`;

  const size = 256;
  const strokeWidth = 5;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progressPct / 100) * circumference;

  const sendAiQuestion = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = generateStudyReply(clean, session.subjectName);
    setAiMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, from: 'user', text: clean },
      { id: `a-${Date.now() + 1}`, from: 'ai', text: reply },
    ]);
    setAiDraft('');
  };

  const presets = AI_PRESETS[session.subjectName] || AI_PRESETS.Physics;

  return (
    <div
      className="focus-screen-bg relative flex-1 flex flex-col justify-between overflow-hidden select-none"
      style={{ padding: '18px 20px 24px', color: '#FFFFFF' }}
    >
      {/* Floating Ambient Particles */}
      {AMBIENT_PARTICLES.map((p, i) => (
        <span
          key={i}
          className="particle-dot"
          style={{
            position: 'absolute',
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            borderRadius: '9999px',
            backgroundColor: '#96E0BA',
            animationDelay: p.delay,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Top Header */}
      <header className="flex items-center justify-between" style={{ zIndex: 2 }}>
        <button
          onClick={onMinimize}
          aria-label="Minimize focus session"
          className="btn-press flex items-center justify-center"
          style={{
            width: 40,
            height: 40,
            borderRadius: '9999px',
            backgroundColor: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#FFFFFF',
          }}
        >
          <ChevronDown size={20} />
        </button>

        <span
          className="tracking-label"
          style={{ color: 'rgba(220, 232, 224, 0.72)', fontSize: 11 }}
        >
          FOCUS SESSION
        </span>

        <div className="flex items-center gap-1.5">
          <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} dark />
          <button
            onClick={() => setShowAI(true)}
            aria-label="AI Doubt Assistant"
            className="btn-press flex items-center justify-center"
            style={{
              width: 38,
              height: 38,
              borderRadius: '9999px',
              backgroundColor: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#96E0BA',
            }}
          >
            <Wand2 size={16} />
          </button>
        </div>
      </header>

      {/* Live Friends Focusing Pill */}
      <div className="flex justify-center" style={{ zIndex: 2 }}>
        <div
          className="inline-flex items-center gap-2.5"
          style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 9999,
            padding: '6px 14px 6px 8px',
          }}
        >
          <div className="flex items-center">
            {friends.slice(0, 3).map((f, idx) => (
              <div
                key={f.id}
                style={{
                  marginLeft: idx === 0 ? 0 : -8,
                  border: '1.5px solid #162B21',
                  borderRadius: '9999px',
                }}
              >
                <Avatar src={f.avatar} name={f.name} size={22} />
              </div>
            ))}
          </div>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '9999px',
              backgroundColor: '#5CC68E',
            }}
          />
          <span style={{ fontSize: 11.5, color: 'rgba(235, 242, 237, 0.86)' }}>
            12 friends are also focusing right now
          </span>
        </div>
      </div>

      {/* Subject Title */}
      <div className="text-center" style={{ zIndex: 2 }}>
        <p
          className="tracking-label"
          style={{ color: 'rgba(205, 220, 210, 0.65)', margin: '0 0 8px 0' }}
        >
          NOW FOCUSING
        </p>
        <h1
          className="font-serif-display"
          style={{ fontSize: 38, fontWeight: 500, margin: '0 0 6px 0', lineHeight: 1.05 }}
        >
          {session.subjectName}
        </h1>
        <p style={{ fontSize: 13.5, color: 'rgba(205, 220, 210, 0.72)', margin: 0 }}>
          Deep focus · Session 2 {session.isPaused ? '· Paused' : ''}
        </p>
      </div>

      {/* Circular Countdown Timer */}
      <div className="flex justify-center" style={{ zIndex: 2 }}>
        <div className="relative" style={{ width: size, height: size }}>
          <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#96E0BA"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 0.8s linear' }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="tracking-label"
              style={{
                fontSize: 10.5,
                color: 'rgba(205, 220, 210, 0.65)',
                marginBottom: 8,
              }}
            >
              REMAINING
            </span>
            <div
              className="font-serif-display"
              style={{
                fontSize: 58,
                fontWeight: 500,
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              {formattedClock}
            </div>
            <span
              style={{
                fontSize: 13.5,
                color: 'rgba(205, 220, 210, 0.72)',
                marginTop: 12,
              }}
            >
              of {session.totalMinutes} min
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Controls Section */}
      <div className="flex flex-col gap-3.5" style={{ zIndex: 2 }}>
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
            <span
              className="tracking-label"
              style={{ fontSize: 10, color: 'rgba(205, 220, 210, 0.7)' }}
            >
              SESSION PROGRESS
            </span>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'rgba(235, 242, 237, 0.9)' }}>
              {progressPct}%
            </span>
          </div>
          <div
            style={{
              width: '100%',
              height: 4.5,
              borderRadius: 9999,
              backgroundColor: 'rgba(255,255,255,0.1)',
              overflow: 'hidden',
              marginBottom: 8,
            }}
          >
            <div
              style={{
                width: `${progressPct}%`,
                height: '100%',
                borderRadius: 9999,
                backgroundColor: '#96E0BA',
                transition: 'width 0.8s linear',
              }}
            />
          </div>
          <p style={{ fontSize: 12.5, color: 'rgba(205, 220, 210, 0.7)', margin: 0 }}>
            {focusedMinutes} min focused · keep the momentum
          </p>
        </div>

        <div
          onClick={onToggleStrictMode}
          className="btn-press flex items-center gap-3.5"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.09)',
            borderRadius: 18,
            padding: '13px 15px',
          }}
        >
          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 38,
              height: 38,
              borderRadius: '9999px',
              backgroundColor: session.strictMode
                ? 'rgba(150, 224, 186, 0.14)'
                : 'rgba(255, 255, 255, 0.08)',
              color: session.strictMode ? '#96E0BA' : '#C2CBC5',
            }}
          >
            {session.strictMode ? <Lock size={17} /> : <LockOpen size={17} />}
          </div>
          <div className="flex-1">
            <div style={{ fontSize: 14.5, fontWeight: 600 }}>
              {session.strictMode ? 'Strict Mode on' : 'Strict Mode paused'}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(205, 220, 210, 0.68)', marginTop: 2 }}>
              {session.strictMode
                ? `${blockedAppsCount} distracting apps blocked · overlay active`
                : 'Tap to re-enable app blocking'}
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowAI(true)}
          className="btn-press w-full flex items-center justify-center gap-2.5"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#FFFFFF',
            padding: '15px',
            borderRadius: 16,
            fontSize: 14.5,
            fontWeight: 600,
          }}
        >
          <Wand2 size={17} color="#96E0BA" />
          Ask AI Doubt Assistant
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onTogglePause}
            className="btn-press flex items-center justify-center gap-2"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#FFFFFF',
              padding: '15px 12px',
              borderRadius: 16,
              fontSize: 14.5,
              fontWeight: 600,
            }}
          >
            {session.isPaused ? (
              <>
                <Play size={15} fill="#FFFFFF" color="#FFFFFF" /> Resume
              </>
            ) : (
              <>
                <Pause size={15} fill="#FFFFFF" color="#FFFFFF" /> Pause
              </>
            )}
          </button>

          <button
            onClick={() => setConfirmEnd(true)}
            className="btn-press flex items-center justify-center gap-2"
            style={{
              backgroundColor: 'rgba(229, 152, 139, 0.08)',
              border: '1px solid rgba(229, 152, 139, 0.34)',
              color: '#E5988B',
              padding: '15px 12px',
              borderRadius: 16,
              fontSize: 14.5,
              fontWeight: 600,
            }}
          >
            <Square size={13} fill="#E5988B" color="#E5988B" />
            End Session
          </button>
        </div>
      </div>

      {/* End Session Confirm Modal */}
      {confirmEnd && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(8, 17, 13, 0.72)', padding: 22, zIndex: 40 }}
          onClick={() => setConfirmEnd(false)}
        >
          <div
            className="w-full rounded-3xl animate-slide-up"
            style={{
              backgroundColor: '#1B3427',
              border: '1px solid rgba(255,255,255,0.12)',
              padding: '22px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif-display" style={{ fontSize: 22, margin: '0 0 8px 0' }}>
              End focus session?
            </h3>
            <p style={{ fontSize: 13.5, color: 'rgba(220,232,224,0.78)', margin: '0 0 20px 0' }}>
              You’ve focused for {Math.max(1, focusedMinutes)} min on {session.subjectName}. Your
              progress will be saved to today’s stats.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setConfirmEnd(false)}
                className="btn-press"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  color: '#FFFFFF',
                  padding: '12px',
                  borderRadius: 9999,
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                Keep Focusing
              </button>
              <button
                onClick={() => {
                  setConfirmEnd(false);
                  onEndSession(Math.max(1, focusedMinutes));
                }}
                className="btn-press border-none"
                style={{
                  backgroundColor: '#96E0BA',
                  color: '#12231B',
                  padding: '12px',
                  borderRadius: 9999,
                  fontSize: 13.5,
                  fontWeight: 700,
                }}
              >
                Save & Finish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Doubt Assistant Drawer */}
      {showAI && (
        <div
          className="absolute inset-0 flex items-end"
          style={{ backgroundColor: 'rgba(8, 17, 13, 0.65)', zIndex: 40 }}
          onClick={() => setShowAI(false)}
        >
          <div
            className="w-full animate-slide-up"
            style={{
              backgroundColor: '#162B21',
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              borderTop: '1px solid rgba(255,255,255,0.14)',
              padding: '20px 18px 22px',
              maxHeight: '76%',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
              <div className="flex items-center gap-2.5">
                <Wand2 size={18} color="#96E0BA" />
                <div>
                  <h3 className="font-serif-display" style={{ fontSize: 19, margin: 0 }}>
                    AI Doubt Assistant
                  </h3>
                  <span style={{ fontSize: 11.5, color: 'rgba(205,220,210,0.68)' }}>
                    {session.subjectName} · Distraction-free helper
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowAI(false)}
                className="btn-press flex items-center justify-center border-none"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div className="scroll-area flex flex-col gap-2.5" style={{ marginBottom: 12 }}>
              {aiMessages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    alignSelf: msg.from === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '86%',
                    backgroundColor:
                      msg.from === 'user' ? '#96E0BA' : 'rgba(255,255,255,0.08)',
                    color: msg.from === 'user' ? '#12231B' : '#FFFFFF',
                    padding: '11px 14px',
                    borderRadius: 16,
                    fontSize: 13.5,
                    lineHeight: 1.45,
                  }}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar" style={{ marginBottom: 10 }}>
              {presets.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendAiQuestion(q)}
                  className="btn-press shrink-0"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#DCE8E0',
                    padding: '7px 12px',
                    borderRadius: 9999,
                    fontSize: 11.5,
                  }}
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendAiQuestion(aiDraft);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={aiDraft}
                onChange={(e) => setAiDraft(e.target.value)}
                placeholder={`Ask a ${session.subjectName} doubt...`}
                className="flex-1 outline-none"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.09)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#FFFFFF',
                  borderRadius: 9999,
                  padding: '11px 16px',
                  fontSize: 13.5,
                }}
              />
              <button
                type="submit"
                aria-label="Ask AI"
                className="btn-press flex items-center justify-center shrink-0 border-none"
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '9999px',
                  backgroundColor: '#96E0BA',
                  color: '#12231B',
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
