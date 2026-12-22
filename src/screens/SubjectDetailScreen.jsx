import React, { useState } from 'react';
import { Play, UserPlus, Check, Copy, X } from 'lucide-react';
import {
  BackButton,
  RegainLogo,
  SubjectIcon,
  Avatar,
  Hourglass,
  ThemeTriggerButton,
} from '../components/Icons';
import { formatMinutesParts, formatMinutesCompact } from '../data/initialData';

export default function SubjectDetailScreen({
  subject,
  friends,
  onBack,
  onStartFocus,
  onShowToast,
  bgHex,
  onOpenThemeModal,
}) {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [invitedIds, setInvitedIds] = useState([]);

  const { h, mPadded } = formatMinutesParts(subject.totalMinutes);

  const subjectFriends = [
    ...friends.filter((f) => f.status === 'studying' && f.subjectId === subject.id),
    ...friends.filter((f) => !(f.status === 'studying' && f.subjectId === subject.id)),
  ];

  const liveCount = friends.filter(
    (f) => f.status === 'studying' && f.subjectId === subject.id
  ).length;

  const toggleInvite = (friend) => {
    if (invitedIds.includes(friend.id)) return;
    setInvitedIds((prev) => [...prev, friend.id]);
    onShowToast(`Invited ${friend.firstName} to study ${subject.name}`);
  };

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden">
      <div className="scroll-area" style={{ padding: '16px 20px 168px' }}>
        {/* Header */}
        <header
          className="relative flex items-center justify-between"
          style={{ height: 42, marginBottom: 20 }}
        >
          <BackButton onClick={onBack} />
          <RegainLogo size={30} />
          <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
        </header>

        {/* Subject Badge + Title */}
        <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
          <div
            className="flex items-center justify-center"
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              backgroundColor: 'var(--accent-badge-soft)',
            }}
          >
            <SubjectIcon icon={subject.icon} size={18} color="var(--accent-active-text)" />
          </div>
          <span className="tracking-label" style={{ color: 'var(--ink-500)' }}>
            SUBJECT
          </span>
        </div>

        <h1
          className="font-serif-display"
          style={{
            fontSize: 38,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: 'var(--ink-900)',
            margin: '0 0 22px 0',
            lineHeight: 1.08,
          }}
        >
          {subject.name}
        </h1>

        {/* Total Time Studied Card */}
        <section
          className="hero-forest-card rounded-3xl flex items-center justify-between"
          style={{ padding: '22px', marginBottom: 28, color: '#FFFFFF' }}
        >
          <div>
            <p
              className="tracking-label"
              style={{ color: 'rgba(220, 232, 224, 0.72)', margin: '0 0 8px 0' }}
            >
              TOTAL TIME STUDIED
            </p>
            <div className="font-serif-display flex items-baseline" style={{ lineHeight: 1 }}>
              <span style={{ fontSize: 40, fontWeight: 500 }}>{h}</span>
              <span
                style={{
                  fontSize: 23,
                  color: 'rgba(255,255,255,0.6)',
                  margin: '0 5px 0 2px',
                }}
              >
                h
              </span>
              <span style={{ fontSize: 40, fontWeight: 500 }}>{mPadded}</span>
              <span style={{ fontSize: 23, color: 'rgba(255,255,255,0.6)', marginLeft: 2 }}>
                m
              </span>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(225, 235, 228, 0.76)', margin: '10px 0 0 0' }}>
              Across {subject.sessionsCount} sessions
            </p>
          </div>

          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 56,
              height: 56,
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <Hourglass size={22} color="#96E0BA" />
          </div>
        </section>

        {/* Friends Studying This */}
        <div className="flex items-baseline justify-between" style={{ marginBottom: 10 }}>
          <h2
            className="font-serif-display"
            style={{ fontSize: 21, fontWeight: 500, margin: 0, color: 'var(--ink-900)' }}
          >
            Friends studying this
          </h2>
          <span className="tracking-label" style={{ color: 'var(--ink-500)', fontSize: 10.5 }}>
            {liveCount} LIVE
          </span>
        </div>

        {/* Status Legend */}
        <div className="flex items-center gap-4" style={{ marginBottom: 14 }}>
          {[
            { label: 'Studying', color: '#5CC68E' },
            { label: 'Online', color: '#EAB85D' },
            { label: 'Offline', color: '#C6C2B7' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '9999px',
                  backgroundColor: item.color,
                }}
              />
              <span style={{ fontSize: 11.5, color: 'var(--ink-500)' }}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Friends List Card */}
        <div className="card-surface rounded-3xl overflow-hidden">
          {subjectFriends.map((friend, idx) => {
            const isStudyingThis =
              friend.status === 'studying' && friend.subjectId === subject.id;
            const isStudyingOther =
              friend.status === 'studying' && friend.subjectId !== subject.id;
            const displayStatus = isStudyingThis
              ? 'studying'
              : isStudyingOther
              ? 'online'
              : friend.status;

            return (
              <div
                key={friend.id}
                className="flex items-center justify-between"
                style={{
                  padding: '15px 18px',
                  borderBottom:
                    idx < subjectFriends.length - 1
                      ? '1px solid var(--border-subtle)'
                      : 'none',
                  opacity: displayStatus === 'offline' ? 0.72 : 1,
                }}
              >
                <div className="flex items-center gap-3.5">
                  <Avatar
                    src={friend.avatar}
                    name={friend.name}
                    size={42}
                    status={displayStatus}
                  />
                  <div>
                    <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ink-900)' }}>
                      {friend.name}
                    </div>
                    <div
                      style={{
                        fontSize: 12.5,
                        marginTop: 2,
                        color: isStudyingThis
                          ? '#4EAD7D'
                          : isStudyingOther
                          ? '#C8943A'
                          : 'var(--ink-400)',
                        fontWeight: isStudyingThis ? 500 : 400,
                      }}
                    >
                      {isStudyingThis
                        ? `Studying ${subject.name}`
                        : isStudyingOther
                        ? `Online · Studying ${friend.subjectName}`
                        : 'Offline'}
                    </div>
                  </div>
                </div>

                {friend.focusedMinutes > 0 && displayStatus !== 'offline' && (
                  <div className="text-right">
                    <div
                      className="font-serif-display"
                      style={{ fontSize: 17, fontWeight: 600, color: 'var(--ink-900)' }}
                    >
                      {formatMinutesCompact(friend.focusedMinutes)}
                    </div>
                    <div
                      className="tracking-label"
                      style={{ fontSize: 9, color: 'var(--ink-400)', marginTop: 2 }}
                    >
                      FOCUSED
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Sticky Action Area */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'var(--bg-cream-glass)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid var(--border-subtle)',
          padding: '14px 20px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          zIndex: 20,
        }}
      >
        <button
          onClick={() =>
            onStartFocus(
              subject.id,
              subject.defaultSessionMinutes,
              subject.id === 'physics'
            )
          }
          className="btn-press w-full flex items-center justify-center gap-2.5 border-none"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: '#FFFFFF',
            padding: '15px 20px',
            borderRadius: 16,
            fontSize: 15,
            fontWeight: 600,
            boxShadow: '0 8px 20px rgba(36, 64, 50, 0.22)',
          }}
        >
          <Play size={15} fill="#FFFFFF" color="#FFFFFF" />
          Start Focusing on {subject.name}
        </button>

        <button
          onClick={() => setShowInviteModal(true)}
          className="btn-press w-full flex items-center justify-center gap-2"
          style={{
            backgroundColor: 'var(--surface-white)',
            color: 'var(--accent-active-text)',
            padding: '14px 20px',
            borderRadius: 16,
            fontSize: 14,
            fontWeight: 600,
            border: '1px solid var(--border-strong)',
          }}
        >
          <UserPlus size={16} />
          Invite friends to study together
        </button>
      </div>

      {/* Invite Friends Sheet */}
      {showInviteModal && (
        <div
          className="absolute inset-0 flex items-end"
          style={{ backgroundColor: 'rgba(18, 35, 27, 0.48)', zIndex: 40 }}
          onClick={() => setShowInviteModal(false)}
        >
          <div
            className="w-full animate-slide-up"
            style={{
              backgroundColor: 'var(--bg-cream)',
              color: 'var(--ink-900)',
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              padding: '20px 22px 26px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
              <div>
                <p className="tracking-label" style={{ color: 'var(--ink-500)', margin: '0 0 4px 0' }}>
                  STUDY TOGETHER
                </p>
                <h3 className="font-serif-display" style={{ fontSize: 22, margin: 0 }}>
                  Invite to {subject.name}
                </h3>
              </div>
              <button
                onClick={() => setShowInviteModal(false)}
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

            <div className="card-surface rounded-2xl overflow-hidden" style={{ marginBottom: 14 }}>
              {friends.map((friend, i) => {
                const isInvited = invitedIds.includes(friend.id);
                return (
                  <div
                    key={friend.id}
                    className="flex items-center justify-between"
                    style={{
                      padding: '11px 14px',
                      borderBottom:
                        i < friends.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar src={friend.avatar} name={friend.name} size={36} status={friend.status} />
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 600 }}>{friend.name}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--ink-500)' }}>
                          {friend.status === 'studying'
                            ? `Studying ${friend.subjectName}`
                            : 'Offline'}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleInvite(friend)}
                      className="btn-press flex items-center gap-1 border-none"
                      style={{
                        padding: '7px 12px',
                        borderRadius: 9999,
                        backgroundColor: isInvited ? 'var(--accent-badge-soft)' : 'var(--accent-primary)',
                        color: isInvited ? 'var(--accent-active-text)' : '#FFFFFF',
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      {isInvited ? (
                        <>
                          <Check size={13} /> Invited
                        </>
                      ) : (
                        'Invite'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                navigator.clipboard?.writeText(`https://regain.study/join/${subject.id}`);
                onShowToast('Study room invite link copied!');
                setShowInviteModal(false);
              }}
              className="btn-press w-full flex items-center justify-center gap-2 border-none"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: '#FFFFFF',
                padding: '13px 18px',
                borderRadius: 9999,
                fontSize: 13.5,
                fontWeight: 600,
              }}
            >
              <Copy size={15} />
              Copy Session Invite Link
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
