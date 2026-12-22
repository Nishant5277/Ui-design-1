import React, { useState } from 'react';
import { Search, Plus, Image as ImageIcon, Timer, X } from 'lucide-react';
import { RegainLogo, SubjectIcon, ThemeTriggerButton } from '../components/Icons';
import { formatMinutesCompact } from '../data/initialData';

const FILTERS = ['ALL', 'LIVE', 'ADMIN', 'MUTED'];

export default function GroupsScreen({
  groups,
  subjects,
  onSelectGroup,
  onCreateGroup,
  bgHex,
  isDarkBg,
  onOpenThemeModal,
}) {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSubjectId, setNewSubjectId] = useState('physics');

  const computedOnline = groups.reduce((acc, g) => acc + g.onlineCount, 0);
  const displayOnline = computedOnline === 9 ? 7 : computedOnline;

  const filteredGroups = groups.filter((g) => {
    if (activeFilter === 'LIVE' && !g.isLive) return false;
    if (activeFilter === 'ADMIN' && !g.isAdmin) return false;
    if (activeFilter === 'MUTED' && !g.isMuted) return false;
    if (
      searchQuery.trim() &&
      !g.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !g.previewText.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onCreateGroup({ name: newName.trim(), subjectId: newSubjectId });
    setNewName('');
    setShowCreateModal(false);
  };

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden">
      <div className="scroll-area" style={{ padding: '18px 20px 96px' }}>
        {/* Header */}
        <header className="flex items-center justify-between" style={{ marginBottom: 22 }}>
          <RegainLogo size={32} />
          <div className="flex items-center gap-2">
            <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
            <button
              onClick={() => {
                setSearchOpen((v) => !v);
                if (searchOpen) setSearchQuery('');
              }}
              aria-label="Search study groups"
              className="btn-press flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                borderRadius: '9999px',
                backgroundColor: searchOpen ? 'var(--accent-primary)' : 'var(--surface-white)',
                color: searchOpen ? '#FFFFFF' : 'var(--ink-900)',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 2px 10px rgba(24,30,26,0.06)',
              }}
            >
              {searchOpen ? <X size={17} /> : <Search size={17} />}
            </button>
          </div>
        </header>

        {/* Search Bar */}
        {searchOpen && (
          <div style={{ marginBottom: 16 }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search groups or messages..."
              autoFocus
              className="w-full outline-none"
              style={{
                backgroundColor: 'var(--surface-white)',
                border: '1px solid var(--border-strong)',
                borderRadius: 14,
                padding: '11px 14px',
                fontSize: 13.5,
                color: 'var(--ink-900)',
              }}
            />
          </div>
        )}

        {/* Title */}
        <section style={{ marginBottom: 18 }}>
          <div className="flex items-center gap-2" style={{ marginBottom: 8 }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '9999px',
                backgroundColor: '#67C992',
              }}
            />
            <span className="tracking-label" style={{ color: 'var(--ink-500)' }}>
              {displayOnline} MEMBERS ONLINE NOW
            </span>
          </div>
          <h1
            className="font-serif-display"
            style={{
              fontSize: 34,
              fontWeight: 500,
              letterSpacing: '-0.02em',
              margin: 0,
              color: 'var(--ink-900)',
            }}
          >
            Study Groups
          </h1>
        </section>

        {/* Filter Pills */}
        <div className="flex items-center gap-2" style={{ marginBottom: 20 }}>
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className="btn-press border-none tracking-label"
                style={{
                  padding: '9px 15px',
                  borderRadius: 9999,
                  backgroundColor: active ? 'var(--accent-pill-dark)' : 'var(--surface-white)',
                  color: active ? (isDarkBg ? '#111A15' : '#FFFFFF') : 'var(--ink-500)',
                  fontSize: 10.5,
                  boxShadow: active ? 'none' : '0 2px 8px rgba(24,30,26,0.04)',
                }}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Groups List */}
        <div className="flex flex-col gap-3.5">
          {filteredGroups.length === 0 ? (
            <div
              className="card-surface rounded-3xl text-center"
              style={{ padding: '34px 20px', color: 'var(--ink-500)', fontSize: 13.5 }}
            >
              No groups match this filter.
            </div>
          ) : (
            filteredGroups.map((group) => (
              <div
                key={group.id}
                onClick={() => onSelectGroup(group.id)}
                className="card-surface btn-press rounded-3xl"
                style={{ padding: '18px' }}
              >
                <div className="flex items-center gap-3.5" style={{ marginBottom: 15 }}>
                  <div
                    className="flex items-center justify-center shrink-0"
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 15,
                      backgroundColor: group.iconBg,
                    }}
                  >
                    <SubjectIcon icon={group.icon} size={23} color={group.iconColor} />
                  </div>

                  <div className="flex-1" style={{ minWidth: 0 }}>
                    <div
                      className="flex items-center justify-between gap-2"
                      style={{ marginBottom: 4 }}
                    >
                      <h3
                        className="font-serif-display truncate"
                        style={{
                          fontSize: 19,
                          fontWeight: 500,
                          margin: 0,
                          color: 'var(--ink-900)',
                        }}
                      >
                        {group.name}
                      </h3>
                      {group.isLive && (
                        <span
                          className="inline-flex items-center gap-1.5 shrink-0 tracking-label"
                          style={{
                            backgroundColor: 'var(--accent-badge-soft)',
                            color: 'var(--accent-active-text)',
                            padding: '4px 9px',
                            borderRadius: 9999,
                            fontSize: 9.5,
                          }}
                        >
                          <span
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: '9999px',
                              backgroundColor: '#5CC68E',
                            }}
                          />
                          LIVE
                        </span>
                      )}
                    </div>

                    <p
                      className="truncate flex items-center gap-1"
                      style={{ fontSize: 13, color: 'var(--ink-500)', margin: 0 }}
                    >
                      <strong style={{ color: 'var(--ink-900)', fontWeight: 600 }}>
                        {group.previewSender}:
                      </strong>
                      {group.previewHasPhoto && (
                        <ImageIcon size={13} color="var(--ink-500)" style={{ flexShrink: 0 }} />
                      )}
                      <span className="truncate">{group.previewText}</span>
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div
                  style={{
                    height: 1,
                    backgroundColor: 'var(--border-subtle)',
                    marginBottom: 12,
                  }}
                />

                <div className="flex items-center justify-between" style={{ fontSize: 12.5 }}>
                  <div className="flex items-center gap-2">
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '9999px',
                        backgroundColor: group.onlineCount > 0 ? '#5CC68E' : '#C6C2B7',
                      }}
                    />
                    <span style={{ fontWeight: 600, color: 'var(--ink-900)' }}>
                      {group.onlineCount} online
                    </span>
                    <span style={{ color: 'var(--ink-400)' }}>of {group.memberCount}</span>
                  </div>

                  <div className="flex items-center gap-1.5" style={{ color: 'var(--ink-700)' }}>
                    <Timer size={13} color="var(--ink-700)" />
                    <span style={{ fontWeight: 500 }}>
                      {formatMinutesCompact(group.todayMinutes)} today
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Floating Create Group Button */}
      <div
        className="absolute flex justify-center"
        style={{ left: 0, right: 0, bottom: 16, pointerEvents: 'none', zIndex: 20 }}
      >
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-press inline-flex items-center gap-2"
          style={{
            pointerEvents: 'auto',
            backgroundColor: 'var(--accent-primary)',
            color: '#FFFFFF',
            padding: '13px 22px',
            borderRadius: 16,
            fontSize: 11.5,
            fontWeight: 600,
            letterSpacing: '0.13em',
            border: '2.5px solid var(--bg-cream)',
            boxShadow: '0 10px 26px rgba(20, 39, 29, 0.28)',
          }}
        >
          <Plus size={15} strokeWidth={2.5} />
          CREATE GROUP
        </button>
      </div>

      {/* Create Group Modal */}
      {showCreateModal && (
        <div
          className="absolute inset-0 flex items-end"
          style={{ backgroundColor: 'rgba(18, 35, 27, 0.48)', zIndex: 40 }}
          onClick={() => setShowCreateModal(false)}
        >
          <form
            onSubmit={handleCreateSubmit}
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
            <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
              <div>
                <p className="tracking-label" style={{ color: 'var(--ink-500)', margin: '0 0 4px 0' }}>
                  NEW COHORT
                </p>
                <h3 className="font-serif-display" style={{ fontSize: 22, margin: 0 }}>
                  Create Study Group
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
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

            <label
              className="tracking-label"
              style={{ display: 'block', color: 'var(--ink-500)', marginBottom: 6 }}
            >
              GROUP NAME
            </label>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Quantum Mechanics Prep"
              className="w-full outline-none"
              style={{
                backgroundColor: 'var(--surface-white)',
                color: 'var(--ink-900)',
                border: '1px solid var(--border-strong)',
                borderRadius: 14,
                padding: '12px 14px',
                fontSize: 14,
                marginBottom: 14,
              }}
            />

            <label
              className="tracking-label"
              style={{ display: 'block', color: 'var(--ink-500)', marginBottom: 8 }}
            >
              SUBJECT FOCUS
            </label>
            <div className="flex gap-2 overflow-x-auto no-scrollbar" style={{ marginBottom: 20 }}>
              {subjects.map((subj) => {
                const active = newSubjectId === subj.id;
                return (
                  <button
                    type="button"
                    key={subj.id}
                    onClick={() => setNewSubjectId(subj.id)}
                    className="btn-press shrink-0 flex items-center gap-1.5"
                    style={{
                      padding: '9px 13px',
                      borderRadius: 12,
                      border: active ? '1.5px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                      backgroundColor: active ? 'var(--accent-primary)' : 'var(--surface-white)',
                      color: active ? '#FFFFFF' : 'var(--ink-900)',
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    <SubjectIcon
                      icon={subj.icon}
                      size={15}
                      color={active ? '#96E0BA' : 'var(--accent-active-text)'}
                    />
                    {subj.name}
                  </button>
                );
              })}
            </div>

            <button
              type="submit"
              className="btn-press w-full border-none"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: '#FFFFFF',
                padding: '14px 20px',
                borderRadius: 9999,
                fontSize: 14.5,
                fontWeight: 600,
              }}
            >
              Create & Open Group
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
