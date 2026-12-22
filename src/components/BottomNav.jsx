import React from 'react';
import { Home, Users, Globe, BarChart2, UserCircle2 } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', Icon: Home },
  { id: 'groups', label: 'GROUPS', Icon: Users },
  { id: 'world', label: 'WORLD', Icon: Globe },
  { id: 'stats', label: 'STATS', Icon: BarChart2 },
  { id: 'profile', label: 'PROFILE', Icon: UserCircle2 },
];

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav
      style={{
        backgroundColor: 'var(--surface-nav)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid var(--border-subtle)',
        padding: '10px 10px 14px',
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        alignItems: 'center',
        zIndex: 30,
        flexShrink: 0,
        transition: 'background-color 0.28s ease',
      }}
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const active = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => onSelectTab(id)}
            className="btn-press flex flex-col items-center justify-center gap-1 border-none bg-transparent"
            style={{
              padding: '4px 0',
              color: active ? 'var(--accent-active-text)' : 'var(--ink-400)',
            }}
          >
            <Icon
              size={21}
              strokeWidth={active ? 2.25 : 1.75}
              fill={active && id === 'home' ? 'var(--accent-active-text)' : 'none'}
            />
            <span
              style={{
                fontSize: '9.5px',
                fontWeight: active ? 700 : 500,
                letterSpacing: '0.1em',
              }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
