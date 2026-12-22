import React from 'react';
import { ShieldCheck, Bookmark, Award, Check, Palette } from 'lucide-react';
import { RegainLogo, Avatar, Flame, ThemeTriggerButton } from '../components/Icons';
import { formatMinutesCompact } from '../data/initialData';
import { BG_PRESETS, FONT_PRESETS } from '../utils/themeEngine';

export default function ProfileScreen({
  user,
  subjects,
  savedPosts,
  todayTotalMinutes,
  onUpdateGoal,
  onToggleBlockedApp,
  onSelectSubject,
  bgHex,
  fontId,
  customFontFamily,
  fontStyle,
  letterSpacing,
  onOpenThemeModal,
  onCyclePreset,
  onResetTheme,
}) {
  const totalAllTime = subjects.reduce((acc, s) => acc + s.totalMinutes, 0);
  const blockedCount = user.strictModeBlockedApps.filter((a) => a.blocked).length;

  const activeBgPreset = BG_PRESETS.find(
    (b) => b.hex.toLowerCase() === bgHex.toLowerCase()
  );
  const activeFontPreset = FONT_PRESETS.find((f) => f.id === fontId);
  const fontDisplayLabel =
    fontId === 'custom' && customFontFamily
      ? customFontFamily
      : activeFontPreset?.name || 'Editorial';

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="scroll-area" style={{ padding: '18px 20px 32px' }}>
        <header className="flex items-center justify-between" style={{ marginBottom: 22 }}>
          <RegainLogo size={32} />
          <div className="flex items-center gap-2.5">
            <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
            <span className="tracking-label" style={{ color: 'var(--ink-500)' }}>
              PROFILE
            </span>
          </div>
        </header>

        {/* User Profile Card */}
        <section
          className="card-surface rounded-3xl flex items-center gap-4"
          style={{ padding: '18px', marginBottom: 18 }}
        >
          <Avatar src={user.avatar} name={user.fullName} size={64} ringColor="var(--accent-primary)" />
          <div className="flex-1" style={{ minWidth: 0 }}>
            <h1
              className="font-serif-display"
              style={{ fontSize: 24, fontWeight: 500, margin: '0 0 2px 0', color: 'var(--ink-900)' }}
            >
              {user.fullName}
            </h1>
            <p style={{ fontSize: 12.5, color: 'var(--ink-500)', margin: '0 0 6px 0' }}>
              {user.university}
            </p>
            <div
              className="inline-flex items-center gap-1.5"
              style={{ fontSize: 12, color: 'var(--accent-active-text)', fontWeight: 600 }}
            >
              <Flame size={14} color="var(--accent-active-text)" fill="#96E0BA" />
              {user.streakDays}-day focus streak
            </div>
          </div>
        </section>

        {/* Summary Hero */}
        <section
          className="hero-forest-card rounded-3xl grid grid-cols-3 text-center"
          style={{ padding: '18px 12px', marginBottom: 22, color: '#FFFFFF' }}
        >
          <div>
            <div className="font-serif-display" style={{ fontSize: 22, fontWeight: 500 }}>
              {formatMinutesCompact(todayTotalMinutes)}
            </div>
            <div className="tracking-label" style={{ fontSize: 9, color: 'rgba(220,232,224,0.72)', marginTop: 4 }}>
              TODAY
            </div>
          </div>
          <div
            style={{
              borderLeft: '1px solid rgba(255,255,255,0.12)',
              borderRight: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <div className="font-serif-display" style={{ fontSize: 22, fontWeight: 500 }}>
              {formatMinutesCompact(totalAllTime)}
            </div>
            <div className="tracking-label" style={{ fontSize: 9, color: 'rgba(220,232,224,0.72)', marginTop: 4 }}>
              ALL-TIME
            </div>
          </div>
          <div>
            <div className="font-serif-display" style={{ fontSize: 22, fontWeight: 500 }}>
              {subjects.reduce((a, s) => a + s.sessionsCount, 0)}
            </div>
            <div className="tracking-label" style={{ fontSize: 9, color: 'rgba(220,232,224,0.72)', marginTop: 4 }}>
              SESSIONS
            </div>
          </div>
        </section>

        {/* Appearance & Font Card */}
        <section style={{ marginBottom: 22 }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
            <div className="flex items-center gap-2">
              <Palette size={17} color="var(--accent-active-text)" />
              <h2 className="font-serif-display" style={{ fontSize: 20, fontWeight: 500, margin: 0 }}>
                Appearance & Font
              </h2>
            </div>
            <button
              onClick={onResetTheme}
              className="btn-press border-none bg-transparent tracking-label"
              style={{ color: 'var(--ink-500)', fontSize: 10 }}
            >
              RESET
            </button>
          </div>

          <div className="card-surface rounded-3xl" style={{ padding: '16px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
              <div className="flex items-center gap-3">
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: '9999px',
                    backgroundColor: bgHex,
                    border: '2px solid var(--border-strong)',
                  }}
                />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-900)' }}>
                    {activeBgPreset ? activeBgPreset.name : bgHex.toUpperCase()}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-500)' }}>
                    {fontDisplayLabel} · {fontStyle} · {letterSpacing}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={onOpenThemeModal}
                className="btn-press border-none"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: '#FFFFFF',
                  padding: '11px 12px',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                Customize Style
              </button>
              <button
                onClick={onCyclePreset}
                className="btn-press"
                style={{
                  backgroundColor: 'var(--bg-tile)',
                  color: 'var(--ink-900)',
                  border: '1px solid var(--border-subtle)',
                  padding: '11px 12px',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                Cycle Preset
              </button>
            </div>
          </div>
        </section>

        {/* Daily Focus Goal Picker */}
        <section style={{ marginBottom: 22 }}>
          <div className="flex items-baseline justify-between" style={{ marginBottom: 10 }}>
            <h2 className="font-serif-display" style={{ fontSize: 20, fontWeight: 500, margin: 0 }}>
              Daily focus goal
            </h2>
            <span style={{ fontSize: 12.5, color: 'var(--accent-active-text)', fontWeight: 600 }}>
              {Math.round(user.dailyGoalMinutes / 60)} hours / day
            </span>
          </div>

          <div className="card-surface grid grid-cols-3 gap-2" style={{ padding: 6, borderRadius: 18 }}>
            {[240, 360, 480].map((mins) => {
              const active = user.dailyGoalMinutes === mins;
              return (
                <button
                  key={mins}
                  onClick={() => onUpdateGoal(mins)}
                  className="btn-press border-none"
                  style={{
                    padding: '11px 0',
                    borderRadius: 13,
                    backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                    color: active ? '#FFFFFF' : 'var(--ink-500)',
                    fontSize: 13.5,
                    fontWeight: 600,
                  }}
                >
                  {mins / 60}h goal
                </button>
              );
            })}
          </div>
        </section>

        {/* Strict Mode Blocked Apps */}
        <section style={{ marginBottom: 22 }}>
          <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} color="var(--accent-active-text)" />
              <h2 className="font-serif-display" style={{ fontSize: 20, fontWeight: 500, margin: 0 }}>
                Strict Mode Shield
              </h2>
            </div>
            <span className="tracking-label" style={{ color: 'var(--ink-500)', fontSize: 10 }}>
              {blockedCount} BLOCKED
            </span>
          </div>

          <div className="card-surface rounded-3xl overflow-hidden">
            {user.strictModeBlockedApps.map((app, i) => (
              <div
                key={app.id}
                onClick={() => onToggleBlockedApp(app.id)}
                className="btn-press flex items-center justify-between"
                style={{
                  padding: '13px 16px',
                  borderBottom:
                    i < user.strictModeBlockedApps.length - 1
                      ? '1px solid var(--border-subtle)'
                      : 'none',
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink-900)' }}>
                  {app.name}
                </span>
                <span
                  className="inline-flex items-center gap-1"
                  style={{
                    padding: '5px 11px',
                    borderRadius: 9999,
                    backgroundColor: app.blocked ? 'var(--accent-badge-soft)' : 'var(--surface-chip)',
                    color: app.blocked ? 'var(--accent-active-text)' : 'var(--ink-400)',
                    fontSize: 11.5,
                    fontWeight: 600,
                  }}
                >
                  {app.blocked && <Check size={12} />}
                  {app.blocked ? 'Blocked' : 'Allowed'}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Saved Study Posts */}
        <section>
          <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
            <div className="flex items-center gap-2">
              <Bookmark size={17} color="var(--accent-active-text)" />
              <h2 className="font-serif-display" style={{ fontSize: 20, fontWeight: 500, margin: 0 }}>
                Saved Posts
              </h2>
            </div>
            <span className="tracking-label" style={{ color: 'var(--ink-500)', fontSize: 10 }}>
              {savedPosts.length} SAVED
            </span>
          </div>

          {savedPosts.length === 0 ? (
            <div
              className="card-surface rounded-3xl text-center"
              style={{ padding: '22px 16px', color: 'var(--ink-500)', fontSize: 13 }}
            >
              Bookmark posts in World to revisit them here.
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {savedPosts.map((post) => (
                <div key={post.id} className="card-surface rounded-2xl" style={{ padding: '14px 16px' }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-active-text)', marginBottom: 4 }}>
                    {post.authorName} · {post.subject}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ink-700)', lineHeight: 1.4 }}>{post.text}</div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Jump to Subjects */}
          <div style={{ marginTop: 22 }}>
            <div className="flex items-center gap-2" style={{ marginBottom: 10 }}>
              <Award size={17} color="var(--accent-active-text)" />
              <h2 className="font-serif-display" style={{ fontSize: 20, fontWeight: 500, margin: 0 }}>
                Your Subjects
              </h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {subjects.map((s) => (
                <button
                  key={s.id}
                  onClick={() => onSelectSubject(s.id)}
                  className="btn-press"
                  style={{
                    backgroundColor: 'var(--surface-white)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 9999,
                    padding: '8px 14px',
                    fontSize: 13,
                    fontWeight: 500,
                    color: 'var(--ink-900)',
                  }}
                >
                  {s.name} · {formatMinutesCompact(s.totalMinutes)}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
