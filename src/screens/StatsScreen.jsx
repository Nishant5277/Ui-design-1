import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { RegainLogo, Flame, Trophy, Gauge, ThemeTriggerButton } from '../components/Icons';
import { formatMinutesParts, formatMinutesCompact } from '../data/initialData';

export default function StatsScreen({
  user,
  subjects,
  statsDays,
  onSelectSubject,
  onShowToast,
  bgHex,
  isDarkBg,
  onOpenThemeModal,
}) {
  const [selectedDayId, setSelectedDayId] = useState('today');
  const [chartType, setChartType] = useState('Pie');
  const [activeSliceId, setActiveSliceId] = useState(null);

  const selectedDay =
    statsDays.find((d) => d.id === selectedDayId) || statsDays[0];

  const goalMinutes = user.dailyGoalMinutes;
  const dayTotal = selectedDay.totalMinutes;
  const goalPct = Math.min(100, Math.round((dayTotal / goalMinutes) * 100));
  const { h, mPadded } = formatMinutesParts(dayTotal);

  const weeklyTotalMinutes = statsDays.reduce((acc, d) => acc + d.totalMinutes, 0);
  const weeklyParts = formatMinutesParts(weeklyTotalMinutes);

  const subjectRows = subjects.map((subj) => {
    const mins = selectedDay.subjects[subj.id] ?? 0;
    const pct = dayTotal > 0 ? Math.round((mins / dayTotal) * 100) : 0;
    return { ...subj, dayMinutes: mins, dayPct: pct };
  });

  const donutOrder = ['biology', 'maths', 'english', 'physics', 'chemistry'];
  const orderedSlices = donutOrder
    .map((id) => subjects.find((s) => s.id === id))
    .filter(Boolean);

  const totalWeeklySubjMins = orderedSlices.reduce(
    (sum, s) => sum + s.weeklyMinutes,
    0
  );

  let currentAngle = -116;
  const slicesWithAngles = orderedSlices.map((s) => {
    const fraction = totalWeeklySubjMins > 0 ? s.weeklyMinutes / totalWeeklySubjMins : 0.2;
    const sweep = fraction * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sweep;
    currentAngle = endAngle;
    return {
      ...s,
      startAngle,
      endAngle,
      midAngle: startAngle + sweep / 2,
    };
  });

  const activeSlice = orderedSlices.find((s) => s.id === activeSliceId);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="scroll-area" style={{ padding: '18px 20px 32px' }}>
        {/* Header */}
        <header className="flex items-center justify-between" style={{ marginBottom: 24 }}>
          <RegainLogo size={32} />
          <div className="flex items-center gap-2">
            <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
            <button
              onClick={() => {
                setSelectedDayId('today');
                onShowToast('Showing week of Oct 8 – Oct 14');
              }}
              aria-label="Jump to today"
              className="btn-press flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                borderRadius: '9999px',
                backgroundColor: 'var(--surface-white)',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 2px 10px rgba(24,30,26,0.05)',
                color: 'var(--ink-900)',
              }}
            >
              <Calendar size={17} />
            </button>
          </div>
        </header>

        {/* Big Daily Focus Header */}
        <section style={{ marginBottom: 22 }}>
          <p className="tracking-label" style={{ color: 'var(--ink-500)', margin: '0 0 6px 0' }}>
            {selectedDay.label}
          </p>
          <div
            className="font-serif-display flex items-baseline"
            style={{ lineHeight: 1, marginBottom: 10, color: 'var(--ink-900)' }}
          >
            <span style={{ fontSize: 48, fontWeight: 500 }}>{h}</span>
            <span
              style={{
                fontSize: 27,
                color: 'var(--ink-500)',
                margin: '0 5px 0 2px',
              }}
            >
              h
            </span>
            <span style={{ fontSize: 48, fontWeight: 500 }}>{mPadded}</span>
            <span style={{ fontSize: 27, color: 'var(--ink-500)', marginLeft: 2 }}>m</span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--ink-500)', margin: '0 0 10px 0' }}>
            of {Math.round(goalMinutes / 60)}h goal · {goalPct}%
          </p>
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
                width: `${goalPct}%`,
                height: '100%',
                borderRadius: 9999,
                backgroundColor: 'var(--accent-active-text)',
                transition: 'width 0.35s ease',
              }}
            />
          </div>
        </section>

        {/* Horizontal Day Selector Cards */}
        <div
          className="flex gap-2.5 overflow-x-auto no-scrollbar"
          style={{ margin: '0 -20px 26px', padding: '2px 20px 4px' }}
        >
          {statsDays.map((day) => {
            const active = day.id === selectedDayId;
            return (
              <button
                key={day.id}
                onClick={() => setSelectedDayId(day.id)}
                className="btn-press shrink-0 flex flex-col items-center justify-center"
                style={{
                  width: 96,
                  padding: '14px 10px',
                  borderRadius: 18,
                  border: active ? 'none' : '1px solid var(--border-subtle)',
                  backgroundColor: active ? 'var(--accent-pill-dark)' : 'var(--surface-white)',
                  color: active ? (isDarkBg ? '#111A15' : '#FFFFFF') : 'var(--ink-900)',
                  boxShadow: active
                    ? '0 8px 20px rgba(24,30,26,0.16)'
                    : '0 2px 10px rgba(24,30,26,0.04)',
                }}
              >
                <span
                  className="tracking-label"
                  style={{
                    fontSize: 9.5,
                    color: active
                      ? isDarkBg
                        ? 'rgba(17,26,21,0.72)'
                        : 'rgba(255,255,255,0.65)'
                      : 'var(--ink-400)',
                    marginBottom: 4,
                  }}
                >
                  {day.label}
                </span>
                <span
                  className="font-serif-display"
                  style={{ fontSize: 23, fontWeight: 500, lineHeight: 1.15 }}
                >
                  {day.dayNumber}
                </span>
                <span
                  style={{
                    fontSize: 11.5,
                    color: active
                      ? isDarkBg
                        ? 'rgba(17,26,21,0.82)'
                        : 'rgba(255,255,255,0.78)'
                      : 'var(--ink-500)',
                    marginTop: 4,
                  }}
                >
                  {formatMinutesCompact(day.totalMinutes)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Time Per Subject */}
        <section style={{ marginBottom: 26 }}>
          <div className="flex items-baseline justify-between" style={{ marginBottom: 12 }}>
            <h2
              className="font-serif-display"
              style={{ fontSize: 21, fontWeight: 500, margin: 0, color: 'var(--ink-900)' }}
            >
              Time per subject
            </h2>
            <span className="tracking-label" style={{ color: 'var(--ink-500)', fontSize: 10 }}>
              {selectedDay.label}
            </span>
          </div>

          <div className="card-surface rounded-3xl" style={{ padding: '18px' }}>
            <div className="flex flex-col gap-4">
              {subjectRows.map((row) => (
                <div
                  key={row.id}
                  onClick={() => onSelectSubject(row.id)}
                  className="btn-press"
                >
                  <div
                    className="flex items-center justify-between"
                    style={{ marginBottom: 7 }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: '9999px',
                          backgroundColor: row.color,
                        }}
                      />
                      <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink-900)' }}>
                        {row.name}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2.5">
                      <span style={{ fontSize: 12, color: 'var(--ink-400)' }}>{row.dayPct}%</span>
                      <span
                        className="font-serif-display"
                        style={{
                          fontSize: 15.5,
                          fontWeight: 600,
                          color: 'var(--ink-900)',
                          minWidth: 46,
                          textAlign: 'right',
                        }}
                      >
                        {formatMinutesCompact(row.dayMinutes)}
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: 5,
                      borderRadius: 9999,
                      backgroundColor: 'var(--track-muted)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${row.dayPct}%`,
                        height: '100%',
                        borderRadius: 9999,
                        backgroundColor: row.color,
                        transition: 'width 0.35s ease',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* This Week Section */}
        <section style={{ marginBottom: 20 }}>
          <div className="flex items-baseline justify-between" style={{ marginBottom: 12 }}>
            <h2
              className="font-serif-display"
              style={{ fontSize: 21, fontWeight: 500, margin: 0, color: 'var(--ink-900)' }}
            >
              This week
            </h2>
            <span className="tracking-label" style={{ color: 'var(--ink-500)', fontSize: 10.5 }}>
              {weeklyParts.h}H {weeklyParts.mPadded}M
            </span>
          </div>

          {/* Segmented Toggle: Pie | Bar | Line */}
          <div
            className="card-surface grid grid-cols-3"
            style={{
              padding: 4,
              borderRadius: 9999,
              marginBottom: 14,
            }}
          >
            {['Pie', 'Bar', 'Line'].map((mode) => {
              const active = chartType === mode;
              return (
                <button
                  key={mode}
                  onClick={() => setChartType(mode)}
                  className="btn-press border-none"
                  style={{
                    padding: '9px 0',
                    borderRadius: 9999,
                    backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                    color: active ? '#FFFFFF' : 'var(--ink-500)',
                    fontSize: 13,
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  {mode}
                </button>
              );
            })}
          </div>

          {/* Chart Card */}
          <div
            className="card-surface rounded-3xl flex flex-col items-center justify-center"
            style={{ padding: '24px 16px' }}
          >
            {chartType === 'Pie' && (
              <>
                <div className="relative" style={{ width: 248, height: 248 }}>
                  <svg viewBox="0 0 240 240" width="248" height="248">
                    {slicesWithAngles.map((slice) => {
                      const isSelected = activeSliceId === slice.id;
                      const outerR = isSelected ? 112 : 108;
                      const innerR = 62;
                      const d = describeDonutArc(
                        120,
                        120,
                        outerR,
                        innerR,
                        slice.startAngle,
                        slice.endAngle
                      );
                      const labelPos = polarToCartesian(
                        120,
                        120,
                        85,
                        slice.midAngle
                      );
                      const isLightSlice =
                        slice.id === 'biology' ||
                        slice.id === 'maths' ||
                        slice.id === 'english';

                      return (
                        <g
                          key={slice.id}
                          style={{ cursor: 'pointer' }}
                          onClick={() =>
                            setActiveSliceId((prev) =>
                              prev === slice.id ? null : slice.id
                            )
                          }
                        >
                          <path
                            d={d}
                            fill={slice.color}
                            stroke="var(--surface-white)"
                            strokeWidth="2.5"
                            style={{ transition: 'all 0.2s ease' }}
                          />
                          <text
                            x={labelPos.x}
                            y={labelPos.y}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill={isLightSlice ? '#181E1A' : '#FFFFFF'}
                            fontSize={slice.weeklyPct < 8 ? '9.5' : '11'}
                            fontWeight="600"
                            style={{ pointerEvents: 'none' }}
                          >
                            {slice.weeklyPct}%
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Center Total Label */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center"
                    style={{ pointerEvents: 'none' }}
                  >
                    <span
                      className="font-serif-display"
                      style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink-900)' }}
                    >
                      {activeSlice
                        ? formatMinutesCompact(activeSlice.weeklyMinutes)
                        : `${weeklyParts.h}h ${weeklyParts.mPadded}m`}
                    </span>
                    <span style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 2 }}>
                      {activeSlice ? activeSlice.name : 'this week'}
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: 11, color: 'var(--ink-400)', margin: '8px 0 0 0' }}>
                  Tap any slice to inspect subject hours
                </p>
              </>
            )}

            {chartType === 'Bar' && (
              <WeeklyBarChart
                days={[...statsDays].reverse()}
                selectedDayId={selectedDayId}
                onSelectDay={setSelectedDayId}
              />
            )}

            {chartType === 'Line' && (
              <WeeklyLineChart days={[...statsDays].reverse()} />
            )}
          </div>
        </section>

        {/* Current Streak Card */}
        <section
          className="hero-forest-card rounded-3xl flex items-center justify-between"
          style={{ padding: '22px', marginBottom: 14, color: '#FFFFFF' }}
        >
          <div>
            <p
              className="tracking-label"
              style={{ color: 'rgba(220, 232, 224, 0.72)', margin: '0 0 8px 0' }}
            >
              CURRENT STREAK
            </p>
            <div className="font-serif-display flex items-baseline" style={{ lineHeight: 1 }}>
              <span style={{ fontSize: 38, fontWeight: 500 }}>{user.streakDays}</span>
              <span
                style={{
                  fontSize: 22,
                  color: 'rgba(255,255,255,0.65)',
                  marginLeft: 8,
                }}
              >
                days
              </span>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(225, 235, 228, 0.78)', margin: '10px 0 0 0' }}>
              You’re on a roll. Keep it going.
            </p>
          </div>

          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 54,
              height: 54,
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            }}
          >
            <Flame size={22} color="#96E0BA" fill="#96E0BA" />
          </div>
        </section>

        {/* Best Day & Daily Average Cards */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="card-surface rounded-3xl" style={{ padding: '18px' }}>
            <div
              className="flex items-center justify-center"
              style={{
                width: 36,
                height: 36,
                borderRadius: 11,
                backgroundColor: 'var(--accent-badge-soft)',
                marginBottom: 16,
              }}
            >
              <Trophy size={16} color="var(--accent-active-text)" />
            </div>
            <p className="tracking-label" style={{ fontSize: 9.5, color: 'var(--ink-500)', margin: '0 0 6px 0' }}>
              BEST DAY
            </p>
            <div
              className="font-serif-display"
              style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink-900)', marginBottom: 4 }}
            >
              {formatMinutesCompact(user.bestDay.durationMinutes)}
            </div>
            <p style={{ fontSize: 12, color: 'var(--ink-400)', margin: 0 }}>
              {user.bestDay.dateLabel}
            </p>
          </div>

          <div className="card-surface rounded-3xl" style={{ padding: '18px' }}>
            <div
              className="flex items-center justify-center"
              style={{
                width: 36,
                height: 36,
                borderRadius: 11,
                backgroundColor: 'var(--surface-chip)',
                marginBottom: 16,
              }}
            >
              <Gauge size={16} color="#B8873E" />
            </div>
            <p className="tracking-label" style={{ fontSize: 9.5, color: 'var(--ink-500)', margin: '0 0 6px 0' }}>
              DAILY AVERAGE
            </p>
            <div
              className="font-serif-display"
              style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink-900)', marginBottom: 4 }}
            >
              {formatMinutesCompact(user.dailyAverageMinutes)}
            </div>
            <p style={{ fontSize: 12, color: 'var(--ink-400)', margin: 0 }}>Last 30 days</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeDonutArc(cx, cy, outerR, innerR, startAngle, endAngle) {
  const p1 = polarToCartesian(cx, cy, outerR, endAngle);
  const p2 = polarToCartesian(cx, cy, outerR, startAngle);
  const p3 = polarToCartesian(cx, cy, innerR, startAngle);
  const p4 = polarToCartesian(cx, cy, innerR, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 0 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 1 ${p4.x} ${p4.y}`,
    'Z',
  ].join(' ');
}

function WeeklyBarChart({ days, selectedDayId, onSelectDay }) {
  const maxMins = Math.max(...days.map((d) => d.totalMinutes), 360);
  return (
    <div className="w-full" style={{ padding: '4px 4px 0' }}>
      <div
        className="flex items-end justify-between gap-2"
        style={{ height: 190, paddingBottom: 8 }}
      >
        {days.map((d) => {
          const pct = Math.max(12, Math.round((d.totalMinutes / maxMins) * 145));
          const active = d.id === selectedDayId;
          return (
            <button
              key={d.id}
              onClick={() => onSelectDay(d.id)}
              className="btn-press flex-1 flex flex-col items-center justify-end border-none bg-transparent"
              style={{ height: '100%', padding: 0 }}
            >
              <span
                style={{
                  fontSize: 10,
                  color: active ? 'var(--accent-active-text)' : 'var(--ink-500)',
                  fontWeight: active ? 700 : 500,
                  marginBottom: 6,
                }}
              >
                {formatMinutesCompact(d.totalMinutes)}
              </span>
              <div
                style={{
                  width: '72%',
                  height: pct,
                  borderRadius: '10px 10px 4px 4px',
                  backgroundColor: active ? 'var(--accent-primary)' : '#96E0BA',
                  transition: 'height 0.3s ease, background-color 0.2s ease',
                }}
              />
              <span
                className="tracking-label"
                style={{
                  fontSize: 9.5,
                  marginTop: 8,
                  color: active ? 'var(--ink-900)' : 'var(--ink-400)',
                }}
              >
                {d.dayNumber}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function WeeklyLineChart({ days }) {
  const w = 310;
  const h = 165;
  const padX = 22;
  const padY = 22;
  const maxMins = Math.max(...days.map((d) => d.totalMinutes), 380);

  const pts = days.map((d, i) => {
    const x = padX + (i / (days.length - 1)) * (w - padX * 2);
    const y = h - padY - (d.totalMinutes / maxMins) * (h - padY * 2);
    return { x, y, day: d };
  });

  const linePath = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${
    h - padY
  } L ${pts[0].x.toFixed(1)} ${h - padY} Z`;

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${w} ${h + 24}`} width="100%" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="lineArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#96E0BA" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#96E0BA" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#lineArea)" />
        <path
          d={linePath}
          fill="none"
          stroke="var(--accent-active-text)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {pts.map((p) => (
          <g key={p.day.id}>
            <circle
              cx={p.x}
              cy={p.y}
              r="4.5"
              fill="var(--accent-active-text)"
              stroke="var(--surface-white)"
              strokeWidth="2"
            />
            <text
              x={p.x}
              y={p.y - 10}
              textAnchor="middle"
              fontSize="9"
              fill="var(--ink-500)"
              fontWeight="600"
            >
              {formatMinutesCompact(p.day.totalMinutes)}
            </text>
            <text
              x={p.x}
              y={h + 8}
              textAnchor="middle"
              fontSize="10"
              fill="var(--ink-400)"
              fontWeight="600"
            >
              {p.day.dayNumber}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
