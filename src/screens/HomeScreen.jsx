import React, { useState } from 'react';
import { ArrowRight, Play, X, Clock } from 'lucide-react';
import {
  RegainLogo,
  SubjectIcon,
  Avatar,
  ThemeTriggerButton,
} from '../components/Icons';
import { formatMinutesParts, formatMinutesCompact } from '../data/initialData';

export default function HomeScreen({
  user,
  subjects,
  todayTotalMinutes,
  onSelectSubject,
  onStartFocus,
  onOpenProfile,
  activeSession,
  onResumeActiveSession,
  bgHex,
  onOpenThemeModal,
}) {
  const [showAllSubjects, setShowAllSubjects] = useState(false);
  const [showFocusPicker, setShowFocusPicker] = useState(false);
  const [selectedSubjectId, setSelectedSubjectId] = useState('physics');
  const [selectedDuration, setSelectedDuration] = useState(50);

  const goalMinutes = user.dailyGoalMinutes;
  const remainingMinutes = Math.max(0, goalMinutes - todayTotalMinutes);
  const goalPct = Math.min(100, Math.floor((todayTotalMinutes / goalMinutes) * 100));
  const { h, m } = formatMinutesParts(todayTotalMinutes);

  const ringSize = 108;
  const strokeWidth = 6.5;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (goalPct / 100) * circumference;

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden">
      <div className="scroll-area" style={{ padding: '18px 20px 104px' }}>
        {/* Top Header */}
        <header className="flex items-center justify-between gap-2" style={{ marginBottom: 24 }}>
          <RegainLogo size={32} />
          <span
            className="tracking-label"
            style={{ color: 'var(--ink-500)', fontSize: 10.5, fontWeight: 600 }}
          >
            TUE, 14 OCT
          </span>
          <div className="flex items-center gap-2">
            <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
            <Avatar
              src={user.avatar}
              name={user.name}
              size={38}
              ringColor="var(--bg-cream-deep)"
              onClick={onOpenProfile}
            />
          </div>
        </header>

        {/* Greeting */}
        <section style={{ marginBottom: 22 }}>
          <p
            className="tracking-label"
            style={{ color: 'var(--ink-500)', margin: '0 0 8px 0' }}
          >
            GOOD AFTERNOON, {user.name.toUpperCase()}
          </p>
          <h1
            className="font-serif-display"
            style={{
              fontSize: 34,
              lineHeight: 1.12,
              fontWeight: 500,
              letterSpacing: '-0.02em',
              color: 'var(--ink-900)',
              margin: 0,
            }}
          >
            Let’s make today
            <br />
            count.
          </h1>
        </section>

        {/* Hero Focus Card */}
        <section
          className="hero-forest-card rounded-3xl"
          style={{ padding: '22px 22px 20px', marginBottom: 28, color: '#FFFFFF' }}
        >
          <div className="flex items-center justify-between gap-3" style={{ marginBottom: 18 }}>
            <div>
              <p
                className="tracking-label"
                style={{ color: 'rgba(220, 232, 224, 0.72)', margin: '0 0 8px 0' }}
              >
                TODAY’S FOCUS
              </p>
              <div className="font-serif-display flex items-baseline" style={{ lineHeight: 1 }}>
                <span style={{ fontSize: 44, fontWeight: 500 }}>{h}</span>
                <span
                  style={{
                    fontSize: 25,
                    fontWeight: 400,
                    color: 'rgba(255,255,255,0.62)',
                    margin: '0 5px 0 2px',
                  }}
                >
                  h
                </span>
                <span style={{ fontSize: 44, fontWeight: 500 }}>{m}</span>
                <span
                  style={{
                    fontSize: 25,
                    fontWeight: 400,
                    color: 'rgba(255,255,255,0.62)',
                    marginLeft: 2,
                  }}
                >
                  m
                </span>
              </div>
              <p
                style={{
                  fontSize: 12.5,
                  color: 'rgba(225, 235, 228, 0.76)',
                  margin: '10px 0 0 0',
                }}
              >
                of {Math.round(goalMinutes / 60)}h goal ·{' '}
                {remainingMinutes === 0
                  ? 'Goal achieved!'
                  : `${formatMinutesCompact(remainingMinutes)} to go`}
              </p>
            </div>

            {/* Circular Progress Ring */}
            <div className="relative shrink-0" style={{ width: ringSize, height: ringSize }}>
              <svg width={ringSize} height={ringSize} style={{ transform: 'rotate(-90deg)' }}>
                <circle
                  cx={ringSize / 2}
                  cy={ringSize / 2}
                  r={radius}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.14)"
                  strokeWidth={strokeWidth}
                />
                <circle
                  cx={ringSize / 2}
                  cy={ringSize / 2}
                  r={radius}
                  fill="none"
                  stroke="#96E0BA"
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                />
              </svg>
              <div
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{ pointerEvents: 'none' }}
              >
                <span
                  className="font-serif-display"
                  style={{ fontSize: 21, fontWeight: 600, lineHeight: 1.1 }}
                >
                  {goalPct}%
                </span>
                <span
                  className="tracking-label"
                  style={{
                    fontSize: 9,
                    color: 'rgba(220,232,224,0.68)',
                    marginTop: 2,
                  }}
                >
                  GOAL
                </span>
              </div>
            </div>
          </div>

          {/* Horizontal progress bar */}
          <div
            style={{
              width: '100%',
              height: 4,
              borderRadius: 9999,
              backgroundColor: 'rgba(255,255,255,0.14)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${goalPct}%`,
                height: '100%',
                borderRadius: 9999,
                background: 'linear-gradient(90deg, #96E0BA 0%, #FFFFFF 100%)',
                transition: 'width 0.5s ease',
              }}
            />
          </div>
        </section>

        {/* Active Minimized Session Banner */}
        {activeSession && (
          <div
            onClick={onResumeActiveSession}
            className="btn-press flex items-center justify-between rounded-2xl"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: '#FFFFFF',
              padding: '11px 15px',
              marginBottom: 20,
              boxShadow: '0 6px 18px rgba(36,64,50,0.2)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '9999px',
                  backgroundColor: '#96E0BA',
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 500 }}>
                {activeSession.subjectName} · {Math.floor(activeSession.remainingSeconds / 60)}:
                {String(activeSession.remainingSeconds % 60).padStart(2, '0')} left
              </span>
            </div>
            <span style={{ fontSize: 12, color: '#96E0BA', fontWeight: 600 }}>Return →</span>
          </div>
        )}

        {/* Your Subjects Header */}
        <div
          className="flex items-baseline justify-between"
          style={{ marginBottom: 14 }}
        >
          <h2
            className="font-serif-display"
            style={{ fontSize: 23, fontWeight: 500, margin: 0, color: 'var(--ink-900)' }}
          >
            Your Subjects
          </h2>
          <button
            onClick={() => setShowAllSubjects((v) => !v)}
            className="btn-press border-none bg-transparent tracking-label"
            style={{ color: 'var(--ink-500)', padding: '4px 0' }}
          >
            {showAllSubjects ? 'SHOW LESS' : 'SEE ALL'}
          </button>
        </div>

        {/* Subjects Carousel or Grid */}
        {showAllSubjects ? (
          <div className="grid grid-cols-2 gap-3">
            {subjects.map((subj) => (
              <SubjectCard
                key={subj.id}
                subject={subj}
                compact
                onClick={() => onSelectSubject(subj.id)}
              />
            ))}
          </div>
        ) : (
          <div
            className="flex gap-3.5 overflow-x-auto no-scrollbar"
            style={{ margin: '0 -20px', padding: '2px 20px 8px' }}
          >
            {subjects.map((subj) => (
              <SubjectCard
                key={subj.id}
                subject={subj}
                onClick={() => onSelectSubject(subj.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating Start Focus Pill + Play FAB */}
      <div
        className="absolute flex items-center gap-3"
        style={{ right: 18, bottom: 18, zIndex: 20 }}
      >
        <button
          onClick={() => setShowFocusPicker(true)}
          className="btn-press border-none"
          style={{
            backgroundColor: '#181E1A',
            color: '#FFFFFF',
            padding: '10px 16px',
            borderRadius: 12,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 8px 22px rgba(24,30,26,0.22)',
          }}
        >
          START FOCUS
        </button>
        <button
          onClick={() => onStartFocus(subjects[0].id, 50, true)}
          aria-label="Start Focus Session"
          className="btn-press flex items-center justify-center"
          style={{
            width: 58,
            height: 58,
            borderRadius: '9999px',
            backgroundColor: 'var(--accent-primary)',
            border: '3.5px solid var(--bg-cream)',
            boxShadow: '0 10px 26px rgba(24, 46, 34, 0.34)',
            color: '#FFFFFF',
          }}
        >
          <Play size={22} fill="#FFFFFF" color="#FFFFFF" style={{ marginLeft: 3 }} />
        </button>
      </div>

      {/* Quick Focus Session Picker Sheet */}
      {showFocusPicker && (
        <div
          className="absolute inset-0 flex items-end"
          style={{ backgroundColor: 'rgba(18, 35, 27, 0.45)', zIndex: 40 }}
          onClick={() => setShowFocusPicker(false)}
        >
          <div
            className="w-full animate-slide-up"
            style={{
              backgroundColor: 'var(--bg-cream)',
              color: 'var(--ink-900)',
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              padding: '20px 22px 28px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
              <div>
                <p className="tracking-label" style={{ color: 'var(--ink-500)', margin: '0 0 4px 0' }}>
                  NEW FOCUS SESSION
                </p>
                <h3 className="font-serif-display" style={{ fontSize: 22, margin: 0 }}>
                  Choose Subject & Length
                </h3>
              </div>
              <button
                onClick={() => setShowFocusPicker(false)}
                className="btn-press flex items-center justify-center border-none"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '9999px',
                  backgroundColor: 'var(--bg-cream-deep)',
                  color: 'var(--ink-900)',
                }}
              >
                <X size={17} />
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar" style={{ marginBottom: 16 }}>
              {subjects.map((subj) => {
                const active = selectedSubjectId === subj.id;
                return (
                  <button
                    key={subj.id}
                    onClick={() => setSelectedSubjectId(subj.id)}
                    className="btn-press shrink-0 flex items-center gap-2"
                    style={{
                      padding: '10px 14px',
                      borderRadius: 14,
                      border: active ? '1.5px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                      backgroundColor: active ? 'var(--accent-primary)' : 'var(--surface-white)',
                      color: active ? '#FFFFFF' : 'var(--ink-900)',
                      fontSize: 13.5,
                      fontWeight: 500,
                    }}
                  >
                    <SubjectIcon
                      icon={subj.icon}
                      size={16}
                      color={active ? '#96E0BA' : 'var(--accent-active-text)'}
                    />
                    {subj.name}
                  </button>
                );
              })}
            </div>

            <p className="tracking-label" style={{ color: 'var(--ink-500)', margin: '0 0 8px 0' }}>
              DURATION
            </p>
            <div className="grid grid-cols-3 gap-2.5" style={{ marginBottom: 20 }}>
              {[25, 50, 90].map((mins) => {
                const active = selectedDuration === mins;
                return (
                  <button
                    key={mins}
                    onClick={() => setSelectedDuration(mins)}
                    className="btn-press flex items-center justify-center gap-1.5"
                    style={{
                      padding: '12px 10px',
                      borderRadius: 14,
                      border: active ? '1.5px solid var(--accent-active-text)' : '1px solid var(--border-subtle)',
                      backgroundColor: active ? 'var(--accent-badge-soft)' : 'var(--surface-white)',
                      color: 'var(--ink-900)',
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    <Clock size={14} color="var(--accent-active-text)" />
                    {mins} min
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                setShowFocusPicker(false);
                onStartFocus(selectedSubjectId, selectedDuration, false);
              }}
              className="btn-press w-full flex items-center justify-center gap-2 border-none"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: '#FFFFFF',
                padding: '15px 20px',
                borderRadius: 9999,
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              <Play size={16} fill="#FFFFFF" color="#FFFFFF" />
              Begin Focus Session
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SubjectCard({ subject, onClick, compact = false }) {
  return (
    <div
      onClick={onClick}
      className="card-surface btn-press shrink-0 rounded-3xl flex flex-col justify-between"
      style={{
        width: compact ? '100%' : 212,
        padding: compact ? '16px' : '18px 18px 16px',
      }}
    >
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
          <div
            className="flex items-center justify-center"
            style={{
              width: 42,
              height: 42,
              borderRadius: 13,
              backgroundColor: 'var(--accent-badge-soft)',
            }}
          >
            <SubjectIcon icon={subject.icon} size={20} color="var(--accent-active-text)" />
          </div>
          <ArrowRight size={16} color="var(--ink-400)" />
        </div>

        <h3
          className="font-serif-display"
          style={{
            fontSize: compact ? 20 : 23,
            fontWeight: 500,
            margin: '0 0 4px 0',
            color: 'var(--ink-900)',
          }}
        >
          {subject.name}
        </h3>
        <p style={{ fontSize: 13, color: 'var(--ink-500)', margin: '0 0 18px 0' }}>
          {formatMinutesCompact(subject.todayMinutes)} today
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: 7 }}>
          <span className="tracking-label" style={{ fontSize: 9.5, color: 'var(--ink-500)' }}>
            PROGRESS
          </span>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-900)' }}>
            {subject.progress}%
          </span>
        </div>
        <div
          style={{
            width: '100%',
            height: 4,
            borderRadius: 9999,
            backgroundColor: 'var(--track-muted)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${subject.progress}%`,
              height: '100%',
              borderRadius: 9999,
              backgroundColor: 'var(--accent-active-text)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
