import React, { useState, useRef, useEffect } from 'react';
import {
  Info,
  Check,
  Play,
  ArrowRight,
  Image as ImageIcon,
  Smile,
  Send,
  BellOff,
  Bell,
  X,
} from 'lucide-react';
import { BackButton, SubjectIcon, Avatar, ThemeTriggerButton } from '../components/Icons';
import { formatMinutesCompact } from '../data/initialData';

const QUICK_EMOJIS = ['🙌', '🔥', '📚', '💡', '✅', '👏'];

export default function GroupChatScreen({
  group,
  friends,
  onBack,
  onSendMessage,
  onJoinFocusSession,
  onToggleMute,
  onShowToast,
  bgHex,
  onOpenThemeModal,
}) {
  const [draft, setDraft] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [attachPhoto, setAttachPhoto] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [group.messages.length]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!draft.trim() && !attachPhoto) return;
    onSendMessage(group.id, {
      text: draft.trim() || (attachPhoto ? 'Shared study notes' : ''),
      image: attachPhoto ? `${import.meta.env.BASE_URL}images/physics-notes.jpg` : null,
    });
    setDraft('');
    setAttachPhoto(false);
    setShowEmojiPicker(false);
  };

  return (
    <div
      className="relative flex-1 flex flex-col overflow-hidden"
      style={{ backgroundColor: 'var(--bg-cream)' }}
    >
      {/* Top Bar */}
      <div
        style={{
          backgroundColor: 'var(--bg-cream-glass)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '14px 16px 12px',
          zIndex: 10,
        }}
      >
        <div
          className="flex items-center justify-between gap-2"
          style={{ marginBottom: 12 }}
        >
          <div className="flex items-center gap-2.5" style={{ minWidth: 0 }}>
            <BackButton onClick={onBack} />
            <div
              className="flex items-center justify-center shrink-0"
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                backgroundColor: group.iconBg,
              }}
            >
              <SubjectIcon icon={group.icon} size={18} color={group.iconColor} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h1
                className="font-serif-display truncate"
                style={{
                  fontSize: 17,
                  fontWeight: 600,
                  margin: 0,
                  color: 'var(--ink-900)',
                  lineHeight: 1.15,
                }}
              >
                {group.name}
              </h1>
              <div className="flex items-center gap-1.5" style={{ marginTop: 2 }}>
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '9999px',
                    backgroundColor: group.onlineCount > 0 ? '#5CC68E' : '#C6C2B7',
                  }}
                />
                <span className="truncate" style={{ fontSize: 11, color: 'var(--ink-500)' }}>
                  {group.onlineCount} active · {group.memberCount} members
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
            <button
              onClick={() => setShowInfo(true)}
              aria-label="Group info"
              className="btn-press flex items-center justify-center shrink-0"
              style={{
                width: 36,
                height: 36,
                borderRadius: '9999px',
                backgroundColor: 'var(--surface-white)',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 2px 8px rgba(24,30,26,0.05)',
                color: 'var(--accent-active-text)',
              }}
            >
              <Info size={16} />
            </button>
          </div>
        </div>

        {/* Today & All-time Stat Pills */}
        <div className="grid grid-cols-2 gap-2.5">
          <div
            className="flex items-center justify-between"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: '#FFFFFF',
              padding: '10px 14px',
              borderRadius: 14,
            }}
          >
            <span
              className="tracking-label"
              style={{ fontSize: 9.5, color: 'rgba(220,232,224,0.78)' }}
            >
              TODAY
            </span>
            <span className="font-serif-display" style={{ fontSize: 16.5, fontWeight: 600 }}>
              {formatMinutesCompact(group.todayMinutes)}
            </span>
          </div>

          <div
            className="card-surface flex items-center justify-between"
            style={{
              padding: '10px 14px',
              borderRadius: 14,
            }}
          >
            <span className="tracking-label" style={{ fontSize: 9.5, color: 'var(--ink-500)' }}>
              ALL-TIME
            </span>
            <span
              className="font-serif-display"
              style={{ fontSize: 16.5, fontWeight: 600, color: 'var(--ink-900)' }}
            >
              {formatMinutesCompact(group.allTimeMinutes)}
            </span>
          </div>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="scroll-area" style={{ padding: '14px 16px 12px' }}>
        <div className="text-center" style={{ marginBottom: 16 }}>
          <span className="tracking-label" style={{ fontSize: 10, color: 'var(--ink-400)' }}>
            TODAY · 13:40
          </span>
        </div>

        <div className="flex flex-col gap-3.5">
          {group.messages.map((msg) => {
            if (msg.type === 'system') {
              return (
                <div key={msg.id} className="flex justify-center" style={{ margin: '4px 0' }}>
                  <div
                    className="flex items-center gap-3"
                    style={{
                      backgroundColor: 'var(--bg-cream-deep)',
                      padding: '10px 16px',
                      borderRadius: 16,
                    }}
                  >
                    <div
                      className="flex items-center justify-center shrink-0"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '9999px',
                        backgroundColor: 'var(--accent-primary)',
                        color: '#FFFFFF',
                      }}
                    >
                      <Check size={14} strokeWidth={2.5} />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-900)' }}>
                        {msg.title}
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--ink-500)' }}>{msg.subtitle}</div>
                    </div>
                  </div>
                </div>
              );
            }

            if (msg.isMe) {
              return (
                <div key={msg.id} className="flex flex-col items-end">
                  {msg.image && (
                    <img
                      src={msg.image}
                      alt="Shared note"
                      style={{
                        maxWidth: '72%',
                        borderRadius: 16,
                        marginBottom: 6,
                        boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
                      }}
                    />
                  )}
                  <div
                    style={{
                      maxWidth: '78%',
                      backgroundColor: 'var(--accent-primary)',
                      color: '#FFFFFF',
                      padding: '11px 16px',
                      borderRadius: 20,
                      borderBottomRightRadius: 6,
                      fontSize: 14,
                      lineHeight: 1.42,
                      boxShadow: '0 4px 12px rgba(36, 64, 50, 0.14)',
                    }}
                  >
                    {msg.text}
                  </div>
                  {msg.statusLabel && (
                    <span style={{ fontSize: 10.5, color: 'var(--ink-400)', marginTop: 4, marginRight: 4 }}>
                      {msg.statusLabel}
                    </span>
                  )}
                </div>
              );
            }

            return (
              <div key={msg.id} className="flex items-end gap-2.5">
                <Avatar src={msg.avatar} name={msg.senderName} size={30} />
                <div style={{ maxWidth: '78%' }}>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: 'var(--ink-500)',
                      marginBottom: 4,
                      marginLeft: 2,
                    }}
                  >
                    {msg.senderName}
                  </div>
                  {msg.image && (
                    <div
                      className="overflow-hidden"
                      style={{
                        borderRadius: 18,
                        marginBottom: 6,
                        boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
                      }}
                    >
                      <img
                        src={msg.image}
                        alt="Study notes"
                        style={{ width: '100%', display: 'block', maxHeight: 190, objectFit: 'cover' }}
                      />
                    </div>
                  )}
                  <div
                    className="card-surface"
                    style={{
                      padding: '12px 15px',
                      borderRadius: 20,
                      borderBottomLeftRadius: 6,
                      fontSize: 14,
                      lineHeight: 1.42,
                      color: 'var(--ink-900)',
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {group.typingUser && (
            <div className="flex items-center gap-2.5">
              <Avatar
                src={group.typingUser.avatar}
                name={group.typingUser.name}
                size={30}
              />
              <div
                className="card-surface inline-flex items-center gap-1.5"
                style={{ padding: '10px 14px', borderRadius: 18 }}
              >
                <span
                  className="typing-dot-1"
                  style={{ width: 6, height: 6, borderRadius: '9999px', backgroundColor: 'var(--ink-900)' }}
                />
                <span
                  className="typing-dot-2"
                  style={{ width: 6, height: 6, borderRadius: '9999px', backgroundColor: 'var(--ink-500)' }}
                />
                <span
                  className="typing-dot-3"
                  style={{ width: 6, height: 6, borderRadius: '9999px', backgroundColor: 'var(--ink-400)' }}
                />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Live Focus Banner + Composer */}
      <div style={{ padding: '6px 14px 16px', backgroundColor: 'var(--bg-cream)' }}>
        <div
          onClick={() => onJoinFocusSession(group.subjectId || 'physics')}
          className="btn-press flex items-center justify-between"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: '#FFFFFF',
            padding: '12px 14px',
            borderRadius: 16,
            marginBottom: 10,
            boxShadow: '0 8px 20px rgba(24, 46, 34, 0.2)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="relative flex items-center justify-center shrink-0"
              style={{
                width: 38,
                height: 38,
                borderRadius: '9999px',
                backgroundColor: 'rgba(255,255,255,0.14)',
              }}
            >
              <Play size={15} fill="#FFFFFF" color="#FFFFFF" style={{ marginLeft: 2 }} />
              <span
                style={{
                  position: 'absolute',
                  top: 1,
                  right: 1,
                  width: 9,
                  height: 9,
                  borderRadius: '9999px',
                  backgroundColor: '#67D49A',
                  border: '1.5px solid var(--accent-primary)',
                }}
              />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Join Focus Session</div>
              <div style={{ fontSize: 11.5, color: 'rgba(225,235,228,0.78)', marginTop: 1 }}>
                {group.isLive || group.liveFocusingCount > 0
                  ? `Live · ${group.liveFocusingCount || 4} focusing · ${
                      group.liveFocusLeftMinutes || 25
                    }m left`
                  : 'Start a group focus room now'}
              </div>
            </div>
          </div>
          <ArrowRight size={17} color="rgba(255,255,255,0.75)" />
        </div>

        {attachPhoto && (
          <div
            className="flex items-center justify-between"
            style={{
              backgroundColor: 'var(--accent-badge-soft)',
              padding: '6px 12px',
              borderRadius: 12,
              marginBottom: 8,
              fontSize: 12,
              color: 'var(--accent-active-text)',
            }}
          >
            <span>📎 physics-notes.jpg attached</span>
            <button
              onClick={() => setAttachPhoto(false)}
              className="border-none bg-transparent btn-press"
              style={{ color: 'var(--accent-active-text)', fontWeight: 600 }}
            >
              Remove
            </button>
          </div>
        )}

        {showEmojiPicker && (
          <div
            className="flex items-center justify-around card-surface"
            style={{
              padding: '8px 10px',
              borderRadius: 14,
              marginBottom: 8,
            }}
          >
            {QUICK_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => setDraft((d) => d + emoji)}
                className="btn-press border-none bg-transparent"
                style={{ fontSize: 19, padding: '2px 6px' }}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}

        {/* Input Row */}
        <form onSubmit={handleSend} className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAttachPhoto((v) => !v)}
            aria-label="Attach photo"
            className="btn-press flex items-center justify-center shrink-0"
            style={{
              width: 42,
              height: 42,
              borderRadius: '9999px',
              backgroundColor: attachPhoto ? 'var(--accent-primary)' : 'var(--surface-white)',
              color: attachPhoto ? '#FFFFFF' : 'var(--ink-900)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <ImageIcon size={18} />
          </button>

          <div
            className="flex-1 flex items-center"
            style={{
              backgroundColor: 'var(--surface-white)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 9999,
              padding: '4px 12px 4px 16px',
              height: 44,
            }}
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Message the group"
              className="flex-1 border-none outline-none bg-transparent"
              style={{ fontSize: 14, color: 'var(--ink-900)', minWidth: 0 }}
            />
            <button
              type="button"
              onClick={() => setShowEmojiPicker((v) => !v)}
              aria-label="Insert emoji"
              className="btn-press border-none bg-transparent flex items-center justify-center"
              style={{ color: showEmojiPicker ? 'var(--accent-active-text)' : 'var(--ink-400)', padding: 4 }}
            >
              <Smile size={19} />
            </button>
          </div>

          <button
            type="submit"
            aria-label="Send message"
            className="btn-press flex items-center justify-center shrink-0 border-none"
            style={{
              width: 44,
              height: 44,
              borderRadius: '9999px',
              backgroundColor: 'var(--accent-primary)',
              color: '#FFFFFF',
              boxShadow: '0 4px 12px rgba(36, 64, 50, 0.2)',
            }}
          >
            <Send size={17} style={{ marginLeft: -1 }} />
          </button>
        </form>
      </div>

      {/* Group Info Modal */}
      {showInfo && (
        <div
          className="absolute inset-0 flex items-end"
          style={{ backgroundColor: 'rgba(18, 35, 27, 0.48)', zIndex: 40 }}
          onClick={() => setShowInfo(false)}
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
                  GROUP DETAILS
                </p>
                <h3 className="font-serif-display" style={{ fontSize: 22, margin: 0 }}>
                  {group.name}
                </h3>
              </div>
              <button
                onClick={() => setShowInfo(false)}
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
              {friends.slice(0, 4).map((member, idx) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between"
                  style={{
                    padding: '10px 14px',
                    borderBottom: idx < 3 ? '1px solid var(--border-subtle)' : 'none',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <Avatar src={member.avatar} name={member.name} size={34} status={member.status} />
                    <span style={{ fontSize: 13.5, fontWeight: 500 }}>{member.name}</span>
                  </div>
                  <span style={{ fontSize: 11.5, color: 'var(--ink-500)' }}>
                    {member.status === 'studying' ? 'Active now' : 'Member'}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                onToggleMute(group.id);
                onShowToast(
                  group.isMuted ? `Unmuted ${group.name}` : `Muted notifications for ${group.name}`
                );
              }}
              className="btn-press w-full flex items-center justify-center gap-2 border-none"
              style={{
                backgroundColor: group.isMuted ? 'var(--accent-primary)' : 'var(--bg-cream-deep)',
                color: group.isMuted ? '#FFFFFF' : 'var(--ink-900)',
                padding: '13px 18px',
                borderRadius: 9999,
                fontSize: 13.5,
                fontWeight: 600,
              }}
            >
              {group.isMuted ? <Bell size={16} /> : <BellOff size={16} />}
              {group.isMuted ? 'Unmute Group Notifications' : 'Mute Group Notifications'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
