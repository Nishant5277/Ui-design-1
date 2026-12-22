import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  INITIAL_USER,
  INITIAL_SUBJECTS,
  INITIAL_FRIENDS,
  INITIAL_GROUPS,
  INITIAL_STATS_DAYS,
  INITIAL_POSTS,
} from './data/initialData';
import {
  DEFAULT_BG_HEX,
  DEFAULT_FONT_ID,
  BG_PRESETS,
  FONT_PRESETS,
  buildThemeVars,
  loadGoogleFontIfNeeded,
} from './utils/themeEngine';
import BottomNav from './components/BottomNav';
import ThemeStyleModal from './components/ThemeStyleModal';
import HomeScreen from './screens/HomeScreen';
import SubjectDetailScreen from './screens/SubjectDetailScreen';
import GroupsScreen from './screens/GroupsScreen';
import GroupChatScreen from './screens/GroupChatScreen';
import StatsScreen from './screens/StatsScreen';
import WorldScreen from './screens/WorldScreen';
import FocusSessionScreen from './screens/FocusSessionScreen';
import ProfileScreen from './screens/ProfileScreen';

function readStoredString(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [user, setUser] = useState(INITIAL_USER);
  const [subjects, setSubjects] = useState(INITIAL_SUBJECTS);
  const [friends] = useState(INITIAL_FRIENDS);
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [statsDays, setStatsDays] = useState(INITIAL_STATS_DAYS);
  const [posts, setPosts] = useState(INITIAL_POSTS);

  // Whole-UI Theme & Custom Font state
  const [bgHex, setBgHex] = useState(() => readStoredString('regain-bg-hex', DEFAULT_BG_HEX));
  const [fontId, setFontId] = useState(() => readStoredString('regain-font-id', DEFAULT_FONT_ID));
  const [customFontFamily, setCustomFontFamily] = useState(() =>
    readStoredString('regain-custom-font', '')
  );
  const [fontStyle, setFontStyle] = useState(() => readStoredString('regain-font-style', 'normal'));
  const [letterSpacing, setLetterSpacing] = useState(() =>
    readStoredString('regain-letter-spacing', 'normal')
  );
  const [themeModalOpen, setThemeModalOpen] = useState(false);

  const themeVars = useMemo(
    () => buildThemeVars(bgHex, { fontId, customFontFamily, fontStyle, letterSpacing }),
    [bgHex, fontId, customFontFamily, fontStyle, letterSpacing]
  );

  useEffect(() => {
    if (fontId === 'custom' && customFontFamily.trim()) {
      loadGoogleFontIfNeeded(customFontFamily);
    }
    const root = document.documentElement;
    Object.entries(themeVars).forEach(([key, value]) => {
      if (key.startsWith('--')) root.style.setProperty(key, value);
    });
    try {
      localStorage.setItem('regain-bg-hex', bgHex);
      localStorage.setItem('regain-font-id', fontId);
      localStorage.setItem('regain-custom-font', customFontFamily);
      localStorage.setItem('regain-font-style', fontStyle);
      localStorage.setItem('regain-letter-spacing', letterSpacing);
    } catch {
      // ignore storage restrictions
    }
  }, [themeVars, bgHex, fontId, customFontFamily, fontStyle, letterSpacing]);

  // Navigation state
  const [activeTab, setActiveTab] = useState('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [selectedGroupId, setSelectedGroupId] = useState(null);

  // Focus Session state
  const [activeSession, setActiveSession] = useState(null);
  const [focusOverlayOpen, setFocusOverlayOpen] = useState(false);

  // Toast state
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const handleApplyCustomFont = (fontName) => {
    loadGoogleFontIfNeeded(fontName);
    setCustomFontFamily(fontName);
    setFontId('custom');
    showToast(`Font applied: ${fontName}`);
  };

  const handleCyclePreset = () => {
    const curBgIdx = BG_PRESETS.findIndex((b) => b.hex.toLowerCase() === bgHex.toLowerCase());
    const nextBg = BG_PRESETS[(curBgIdx + 1) % BG_PRESETS.length];
    const curFontIdx = FONT_PRESETS.findIndex((f) => f.id === fontId);
    const nextFont = FONT_PRESETS[(curFontIdx + 1) % FONT_PRESETS.length];
    setBgHex(nextBg.hex);
    setFontId(nextFont.id);
    showToast(`${nextBg.name} · ${nextFont.name}`);
  };

  const handleResetTheme = () => {
    setBgHex(DEFAULT_BG_HEX);
    setFontId(DEFAULT_FONT_ID);
    setCustomFontFamily('');
    setFontStyle('normal');
    setLetterSpacing('normal');
    showToast('Reset to Editorial Cream · Playfair');
  };

  // Live 1-second timer tick for active focus session
  useEffect(() => {
    if (!activeSession || activeSession.isPaused) return;
    const interval = setInterval(() => {
      setActiveSession((prev) => {
        if (!prev || prev.isPaused) return prev;
        if (prev.remainingSeconds <= 1) {
          return { ...prev, remainingSeconds: 0, isPaused: true };
        }
        return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [activeSession?.id, activeSession?.isPaused]);

  const todayTotalMinutes = subjects.reduce((sum, s) => sum + s.todayMinutes, 0);

  const handleSelectTab = (tab) => {
    setActiveTab(tab);
    setSelectedSubjectId(null);
    setSelectedGroupId(null);
  };

  const handleStartFocus = (subjectId, durationMinutes = 50, matchScreenshotClock = false) => {
    const subj = subjects.find((s) => s.id === subjectId) || subjects[0];
    const totalSecs = durationMinutes * 60;
    const remainingSecs = matchScreenshotClock && durationMinutes === 50 ? 32 * 60 + 18 : totalSecs;
    setActiveSession({
      id: Date.now(),
      subjectId: subj.id,
      subjectName: subj.name,
      totalMinutes: durationMinutes,
      remainingSeconds: remainingSecs,
      isPaused: false,
      strictMode: true,
    });
    setFocusOverlayOpen(true);
  };

  const handleEndFocusSession = (loggedMinutes) => {
    if (!activeSession) return;
    const { subjectId, subjectName } = activeSession;

    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              todayMinutes: s.todayMinutes + loggedMinutes,
              totalMinutes: s.totalMinutes + loggedMinutes,
              weeklyMinutes: s.weeklyMinutes + loggedMinutes,
              sessionsCount: s.sessionsCount + 1,
              progress: Math.min(100, s.progress + Math.max(1, Math.round(loggedMinutes / 10))),
            }
          : s
      )
    );

    setStatsDays((prev) =>
      prev.map((d) =>
        d.id === 'today'
          ? {
              ...d,
              totalMinutes: d.totalMinutes + loggedMinutes,
              subjects: {
                ...d.subjects,
                [subjectId]: (d.subjects[subjectId] || 0) + loggedMinutes,
              },
            }
          : d
      )
    );

    setActiveSession(null);
    setFocusOverlayOpen(false);
    showToast(`Saved ${loggedMinutes}m of ${subjectName} focus!`);
  };

  const handleSendMessage = (groupId, { text, image }) => {
    const newMsg = {
      id: `msg-${Date.now()}`,
      type: image ? 'image-text' : 'text',
      senderId: user.id,
      senderName: user.name,
      text,
      image,
      isMe: true,
      statusLabel: 'Sent',
    };

    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              messages: [...g.messages, newMsg],
              previewSender: 'You',
              previewText: image ? 'sent a photo' : text,
              previewHasPhoto: Boolean(image),
            }
          : g
      )
    );
  };

  const handleCreateGroup = ({ name, subjectId }) => {
    const subj = subjects.find((s) => s.id === subjectId) || subjects[0];
    const newGroup = {
      id: `grp-${Date.now()}`,
      name,
      icon: subj.icon,
      iconBg: '#244032',
      iconColor: '#FFFFFF',
      subjectId: subj.id,
      isLive: true,
      isAdmin: true,
      isMuted: false,
      onlineCount: 1,
      memberCount: 1,
      todayMinutes: 0,
      allTimeMinutes: 0,
      liveFocusLeftMinutes: 25,
      liveFocusingCount: 1,
      previewSender: 'You',
      previewText: 'created this study group',
      previewHasPhoto: false,
      typingUser: null,
      messages: [
        {
          id: `sys-${Date.now()}`,
          type: 'system',
          title: `${name} created`,
          subtitle: 'Invite friends or start a live focus session',
        },
      ],
    };
    setGroups((prev) => [newGroup, ...prev]);
    setSelectedGroupId(newGroup.id);
    showToast(`Created "${name}"`);
  };

  const handleToggleMuteGroup = (groupId) => {
    setGroups((prev) =>
      prev.map((g) => (g.id === groupId ? { ...g, isMuted: !g.isMuted } : g))
    );
  };

  const handleToggleLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleToggleSave = (postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, saved: !p.saved } : p))
    );
  };

  const handleAddComment = (postId, text) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              commentCount: p.commentCount + 1,
              comments: [
                ...p.comments,
                { id: `c-${Date.now()}`, author: user.fullName, text },
              ],
            }
          : p
      )
    );
  };

  const handleCreatePost = ({ text, subject }) => {
    const newPost = {
      id: `post-${Date.now()}`,
      authorId: user.id,
      authorName: user.fullName,
      avatar: user.avatar,
      timeAgo: 'Just now',
      subject,
      following: true,
      text,
      mediaType: 'none',
      likes: 0,
      liked: false,
      saved: false,
      comments: [],
      commentCount: 0,
    };
    setPosts((prev) => [newPost, ...prev]);
    showToast('Published post to World!');
  };

  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId);
  const selectedGroup = groups.find((g) => g.id === selectedGroupId);
  const blockedAppsCount = user.strictModeBlockedApps.filter((a) => a.blocked).length;

  const showBottomNav = !focusOverlayOpen && !selectedSubject && !selectedGroup;

  return (
    <div className="app-viewport">
      <main className="mobile-shell">
        {/* Global Toast */}
        {toast && (
          <div
            className="animate-slide-up"
            style={{
              position: 'absolute',
              top: 14,
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: 'var(--accent-primary)',
              color: '#FFFFFF',
              padding: '9px 16px',
              borderRadius: 9999,
              fontSize: 12,
              fontWeight: 600,
              zIndex: 60,
              boxShadow: '0 8px 20px rgba(0,0,0,0.24)',
              whiteSpace: 'nowrap',
              border: '1px solid rgba(255,255,255,0.16)',
            }}
          >
            {toast.message}
          </div>
        )}

        {/* Active Screen */}
        {focusOverlayOpen && activeSession ? (
          <FocusSessionScreen
            session={activeSession}
            friends={friends}
            blockedAppsCount={blockedAppsCount}
            onMinimize={() => setFocusOverlayOpen(false)}
            onTogglePause={() =>
              setActiveSession((prev) =>
                prev ? { ...prev, isPaused: !prev.isPaused } : prev
              )
            }
            onToggleStrictMode={() =>
              setActiveSession((prev) => {
                if (!prev) return prev;
                showToast(
                  prev.strictMode ? 'Strict Mode paused' : 'Strict Mode enabled'
                );
                return { ...prev, strictMode: !prev.strictMode };
              })
            }
            onEndSession={handleEndFocusSession}
            bgHex={bgHex}
            onOpenThemeModal={() => setThemeModalOpen(true)}
          />
        ) : selectedSubject ? (
          <SubjectDetailScreen
            subject={selectedSubject}
            friends={friends}
            onBack={() => setSelectedSubjectId(null)}
            onStartFocus={handleStartFocus}
            onShowToast={showToast}
            bgHex={bgHex}
            onOpenThemeModal={() => setThemeModalOpen(true)}
          />
        ) : selectedGroup ? (
          <GroupChatScreen
            group={selectedGroup}
            friends={friends}
            onBack={() => setSelectedGroupId(null)}
            onSendMessage={handleSendMessage}
            onJoinFocusSession={(subjId) => handleStartFocus(subjId, 50, true)}
            onToggleMute={handleToggleMuteGroup}
            onShowToast={showToast}
            bgHex={bgHex}
            onOpenThemeModal={() => setThemeModalOpen(true)}
          />
        ) : activeTab === 'home' ? (
          <HomeScreen
            user={user}
            subjects={subjects}
            todayTotalMinutes={todayTotalMinutes}
            onSelectSubject={(id) => setSelectedSubjectId(id)}
            onStartFocus={handleStartFocus}
            onOpenProfile={() => handleSelectTab('profile')}
            activeSession={activeSession}
            onResumeActiveSession={() => setFocusOverlayOpen(true)}
            bgHex={bgHex}
            onOpenThemeModal={() => setThemeModalOpen(true)}
          />
        ) : activeTab === 'groups' ? (
          <GroupsScreen
            groups={groups}
            subjects={subjects}
            onSelectGroup={(id) => setSelectedGroupId(id)}
            onCreateGroup={handleCreateGroup}
            bgHex={bgHex}
            isDarkBg={themeVars.isDark}
            onOpenThemeModal={() => setThemeModalOpen(true)}
          />
        ) : activeTab === 'world' ? (
          <WorldScreen
            user={user}
            friends={friends}
            posts={posts}
            subjects={subjects}
            onToggleLike={handleToggleLike}
            onToggleSave={handleToggleSave}
            onAddComment={handleAddComment}
            onCreatePost={handleCreatePost}
            onOpenProfile={() => handleSelectTab('profile')}
            onShowToast={showToast}
            bgHex={bgHex}
            onOpenThemeModal={() => setThemeModalOpen(true)}
          />
        ) : activeTab === 'stats' ? (
          <StatsScreen
            user={user}
            subjects={subjects}
            statsDays={statsDays}
            onSelectSubject={(id) => setSelectedSubjectId(id)}
            onShowToast={showToast}
            bgHex={bgHex}
            isDarkBg={themeVars.isDark}
            onOpenThemeModal={() => setThemeModalOpen(true)}
          />
        ) : (
          <ProfileScreen
            user={user}
            subjects={subjects}
            savedPosts={posts.filter((p) => p.saved)}
            todayTotalMinutes={todayTotalMinutes}
            onUpdateGoal={(mins) => {
              setUser((u) => ({ ...u, dailyGoalMinutes: mins }));
              showToast(`Daily goal updated to ${mins / 60}h`);
            }}
            onToggleBlockedApp={(appId) =>
              setUser((u) => ({
                ...u,
                strictModeBlockedApps: u.strictModeBlockedApps.map((a) =>
                  a.id === appId ? { ...a, blocked: !a.blocked } : a
                ),
              }))
            }
            onSelectSubject={(id) => setSelectedSubjectId(id)}
            bgHex={bgHex}
            fontId={fontId}
            customFontFamily={customFontFamily}
            fontStyle={fontStyle}
            letterSpacing={letterSpacing}
            onOpenThemeModal={() => setThemeModalOpen(true)}
            onCyclePreset={handleCyclePreset}
            onResetTheme={handleResetTheme}
          />
        )}

        {/* Bottom Navigation */}
        {showBottomNav && (
          <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
        )}

        {/* Appearance & Font Modal */}
        <ThemeStyleModal
          isOpen={themeModalOpen}
          onClose={() => setThemeModalOpen(false)}
          bgHex={bgHex}
          fontId={fontId}
          customFontFamily={customFontFamily}
          fontStyle={fontStyle}
          letterSpacing={letterSpacing}
          onSelectBgHex={setBgHex}
          onSelectFontId={setFontId}
          onApplyCustomFont={handleApplyCustomFont}
          onSelectFontStyle={setFontStyle}
          onSelectLetterSpacing={setLetterSpacing}
          onCyclePreset={handleCyclePreset}
          onResetTheme={handleResetTheme}
        />
      </main>
    </div>
  );
}
