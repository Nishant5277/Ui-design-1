export const INITIAL_USER = {
  id: 'aisha',
  name: 'Aisha',
  fullName: 'Aisha Patel',
  handle: '@aisha.studies',
  university: 'Imperial College London · BSc Physics',
  avatar: `${import.meta.env.BASE_URL}images/avatars/aisha.jpg`,
  dailyGoalMinutes: 360, // 6h goal
  streakDays: 7,
  bestDay: { durationMinutes: 365, dateLabel: 'Sat, 11 Oct' },
  dailyAverageMinutes: 232, // 3h 52m
  strictModeBlockedApps: [
    { id: 'ig', name: 'Instagram', blocked: true },
    { id: 'tt', name: 'TikTok', blocked: true },
    { id: 'yt', name: 'YouTube Shorts', blocked: true },
    { id: 'x', name: 'X / Twitter', blocked: true },
    { id: 'rd', name: 'Reddit', blocked: true },
    { id: 'sc', name: 'Snapchat', blocked: true },
  ],
};

export const INITIAL_SUBJECTS = [
  {
    id: 'physics',
    name: 'Physics',
    icon: 'atom',
    color: '#244032',
    badgeBg: '#E9EFEA',
    todayMinutes: 110, // 1h 50m
    progress: 74,
    totalMinutes: 1115, // 18h 35m
    sessionsCount: 23,
    weeklyMinutes: 690, // 41.3% of 27h 52m (1672m)
    weeklyPct: 41.3,
    defaultSessionMinutes: 50,
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: 'flask',
    color: '#5A7C6A',
    badgeBg: '#EBF4EE',
    todayMinutes: 72, // 1h 12m
    progress: 60,
    totalMinutes: 730, // 12h 10m
    sessionsCount: 16,
    weeklyMinutes: 436, // 26.1%
    weeklyPct: 26.1,
    defaultSessionMinutes: 45,
  },
  {
    id: 'biology',
    name: 'Biology',
    icon: 'dna',
    color: '#96E0BA',
    badgeBg: '#EBF8F1',
    todayMinutes: 40, // 40m
    progress: 48,
    totalMinutes: 465, // 7h 45m
    sessionsCount: 11,
    weeklyMinutes: 246, // 14.7%
    weeklyPct: 14.7,
    defaultSessionMinutes: 35,
  },
  {
    id: 'maths',
    name: 'Maths',
    icon: 'sqrt',
    color: '#C59E63',
    badgeBg: '#F6EFE3',
    todayMinutes: 30, // 30m
    progress: 52,
    totalMinutes: 560, // 9h 20m
    sessionsCount: 14,
    weeklyMinutes: 200, // 12.0%
    weeklyPct: 12.0,
    defaultSessionMinutes: 40,
  },
  {
    id: 'english',
    name: 'English',
    icon: 'book',
    color: '#CEC8BC',
    badgeBg: '#F1EFE9',
    todayMinutes: 20, // 20m
    progress: 40,
    totalMinutes: 315, // 5h 15m
    sessionsCount: 8,
    weeklyMinutes: 100, // 5.98%
    weeklyPct: 5.98,
    defaultSessionMinutes: 30,
  },
];

export const INITIAL_FRIENDS = [
  {
    id: 'marcus',
    name: 'Marcus Oyelaran',
    firstName: 'Marcus',
    avatar: `${import.meta.env.BASE_URL}images/avatars/marcus.jpg`,
    status: 'studying',
    subjectId: 'physics',
    subjectName: 'Physics',
    focusedMinutes: 42,
    following: true,
  },
  {
    id: 'priya',
    name: 'Priya Nair',
    firstName: 'Priya',
    avatar: `${import.meta.env.BASE_URL}images/avatars/priya.jpg`,
    status: 'studying',
    subjectId: 'physics',
    subjectName: 'Physics',
    focusedMinutes: 68, // 1h 08m
    following: true,
  },
  {
    id: 'hannah',
    name: 'Hannah Lee',
    firstName: 'Hannah',
    avatar: `${import.meta.env.BASE_URL}images/avatars/hannah.jpg`,
    status: 'studying',
    subjectId: 'maths',
    subjectName: 'Maths',
    focusedMinutes: 25,
    following: true,
  },
  {
    id: 'tomas',
    name: 'Tomás Reyes',
    firstName: 'Tomás',
    avatar: `${import.meta.env.BASE_URL}images/avatars/tomas.jpg`,
    status: 'studying',
    subjectId: 'chemistry',
    subjectName: 'Chemistry',
    focusedMinutes: 34,
    following: true,
  },
  {
    id: 'daniel',
    name: 'Daniel Brooks',
    firstName: 'Daniel',
    avatar: `${import.meta.env.BASE_URL}images/avatars/daniel.jpg`,
    status: 'offline',
    subjectId: 'physics',
    subjectName: 'Physics',
    focusedMinutes: 0,
    following: false,
  },
  {
    id: 'sofia',
    name: 'Sofia Marin',
    firstName: 'Sofia',
    avatar: `${import.meta.env.BASE_URL}images/avatars/sofia.jpg`,
    status: 'offline',
    subjectId: 'physics',
    subjectName: 'Physics',
    focusedMinutes: 0,
    following: true,
  },
];

export const INITIAL_GROUPS = [
  {
    id: 'physics-night-owls',
    name: 'Physics Night Owls',
    icon: 'atom',
    iconBg: '#244032',
    iconColor: '#FFFFFF',
    subjectId: 'physics',
    isLive: true,
    isAdmin: true,
    isMuted: false,
    onlineCount: 4,
    memberCount: 12,
    todayMinutes: 580, // 9h 40m
    allTimeMinutes: 7695, // 128h 15m
    liveFocusLeftMinutes: 25,
    liveFocusingCount: 4,
    previewSender: 'Marcus',
    previewText: 'anyone have the Lagrangian notes...',
    previewHasPhoto: false,
    typingUser: { name: 'Tomás', avatar: `${import.meta.env.BASE_URL}images/avatars/tomas.jpg` },
    messages: [
      {
        id: 'm1',
        type: 'text',
        senderId: 'marcus',
        senderName: 'Marcus',
        avatar: `${import.meta.env.BASE_URL}images/avatars/marcus.jpg`,
        text: 'Anyone have the Lagrangian notes from Tuesday? My scan is unreadable.',
        isMe: false,
      },
      {
        id: 'm2',
        type: 'image-text',
        senderId: 'priya',
        senderName: 'Priya',
        avatar: `${import.meta.env.BASE_URL}images/avatars/priya.jpg`,
        image: `${import.meta.env.BASE_URL}images/physics-notes.jpg`,
        text: 'Found them! Page 3 has the derivation.',
        isMe: false,
      },
      {
        id: 'm3',
        type: 'text',
        senderId: 'aisha',
        senderName: 'Aisha',
        text: 'Thank you! Saving this for tonight.',
        isMe: true,
        statusLabel: 'Seen by 3',
      },
      {
        id: 'm4',
        type: 'text',
        senderId: 'hannah',
        senderName: 'Hannah',
        avatar: `${import.meta.env.BASE_URL}images/avatars/hannah.jpg`,
        text: "Focus session starts at 4pm. Who's in?",
        isMe: false,
      },
      {
        id: 'm5',
        type: 'system',
        title: 'Focus session ended',
        subtitle: '1h 20m · 6 joined',
      },
      {
        id: 'm6',
        type: 'text',
        senderId: 'aisha',
        senderName: 'Aisha',
        text: "I'm in. Joining now.",
        isMe: true,
        statusLabel: 'Seen',
      },
    ],
  },
  {
    id: 'chem-finals',
    name: "Chem Finals '25",
    icon: 'flask',
    iconBg: '#96E0BA',
    iconColor: '#1B3427',
    subjectId: 'chemistry',
    isLive: false,
    isAdmin: false,
    isMuted: false,
    onlineCount: 2,
    memberCount: 8,
    todayMinutes: 312, // 5h 12m
    allTimeMinutes: 4470, // 74h 30m
    liveFocusLeftMinutes: 0,
    liveFocusingCount: 0,
    previewSender: 'Priya',
    previewText: 'sent a photo',
    previewHasPhoto: true,
    typingUser: null,
    messages: [
      {
        id: 'cm1',
        type: 'text',
        senderId: 'tomas',
        senderName: 'Tomás',
        avatar: `${import.meta.env.BASE_URL}images/avatars/tomas.jpg`,
        text: 'Did everyone finish the organic mechanisms sheet?',
        isMe: false,
      },
      {
        id: 'cm2',
        type: 'image-text',
        senderId: 'priya',
        senderName: 'Priya',
        avatar: `${import.meta.env.BASE_URL}images/avatars/priya.jpg`,
        image: `${import.meta.env.BASE_URL}images/physics-notes.jpg`,
        text: 'Here is my summary table for SN1 vs SN2.',
        isMe: false,
      },
    ],
  },
  {
    id: 'maths-cohort-b',
    name: 'Maths Cohort B',
    icon: 'sqrt',
    iconBg: '#DDD8CB',
    iconColor: '#1E2420',
    subjectId: 'maths',
    isLive: false,
    isAdmin: true,
    isMuted: false,
    onlineCount: 3,
    memberCount: 10,
    todayMinutes: 255, // 4h 15m
    allTimeMinutes: 3785, // 63h 05m
    liveFocusLeftMinutes: 18,
    liveFocusingCount: 3,
    previewSender: 'Hannah',
    previewText: '25 min focus starts at...',
    previewHasPhoto: false,
    typingUser: null,
    messages: [
      {
        id: 'mm1',
        type: 'text',
        senderId: 'hannah',
        senderName: 'Hannah',
        avatar: `${import.meta.env.BASE_URL}images/avatars/hannah.jpg`,
        text: '25 min focus starts at 4:15pm — working through multivariable calculus problem set 4.',
        isMe: false,
      },
    ],
  },
  {
    id: 'bio-study-club',
    name: 'Bio Study Club',
    icon: 'dna',
    iconBg: '#EBF4EE',
    iconColor: '#244032',
    subjectId: 'biology',
    isLive: false,
    isAdmin: false,
    isMuted: true,
    onlineCount: 0,
    memberCount: 6,
    todayMinutes: 80, // 1h 20m
    allTimeMinutes: 1870, // 31h 10m
    liveFocusLeftMinutes: 0,
    liveFocusingCount: 0,
    previewSender: 'Sofia',
    previewText: 'Session ended · 1h 20m logged',
    previewHasPhoto: false,
    typingUser: null,
    messages: [
      {
        id: 'bm1',
        type: 'system',
        title: 'Focus session ended',
        subtitle: '1h 20m · 4 joined',
      },
      {
        id: 'bm2',
        type: 'text',
        senderId: 'sofia',
        senderName: 'Sofia',
        avatar: `${import.meta.env.BASE_URL}images/avatars/sofia.jpg`,
        text: 'Great genetics review today! Catch everyone tomorrow morning.',
        isMe: false,
      },
    ],
  },
];

export const INITIAL_STATS_DAYS = [
  {
    id: 'today',
    label: 'TODAY',
    dayNumber: '14',
    shortLabel: 'Today',
    totalMinutes: 272, // 4h 32m
    subjects: { physics: 110, chemistry: 72, biology: 40, maths: 30, english: 20 },
  },
  {
    id: 'yesterday',
    label: 'YESTERDAY',
    dayNumber: '13',
    shortLabel: 'Yesterday',
    totalMinutes: 310, // 5h 10m
    subjects: { physics: 125, chemistry: 85, biology: 45, maths: 35, english: 20 },
  },
  {
    id: 'sun',
    label: 'SUN',
    dayNumber: '12',
    shortLabel: 'Sun, 12 Oct',
    totalMinutes: 165, // 2h 45m
    subjects: { physics: 65, chemistry: 45, biology: 25, maths: 20, english: 10 },
  },
  {
    id: 'sat',
    label: 'SAT',
    dayNumber: '11',
    shortLabel: 'Sat, 11 Oct',
    totalMinutes: 365, // 6h 05m
    subjects: { physics: 150, chemistry: 95, biology: 55, maths: 40, english: 25 },
  },
  {
    id: 'fri',
    label: 'FRI',
    dayNumber: '10',
    shortLabel: 'Fri, 10 Oct',
    totalMinutes: 220, // 3h 40m
    subjects: { physics: 90, chemistry: 55, biology: 35, maths: 25, english: 15 },
  },
  {
    id: 'thu',
    label: 'THU',
    dayNumber: '9',
    shortLabel: 'Thu, 9 Oct',
    totalMinutes: 195, // 3h 15m
    subjects: { physics: 80, chemistry: 49, biology: 26, maths: 30, english: 10 },
  },
  {
    id: 'wed',
    label: 'WED',
    dayNumber: '8',
    shortLabel: 'Wed, 8 Oct',
    totalMinutes: 145, // 2h 25m
    subjects: { physics: 70, chemistry: 35, biology: 20, maths: 20, english: 0 },
  },
];

export const INITIAL_POSTS = [
  {
    id: 'p1',
    authorId: 'priya',
    authorName: 'Priya Nair',
    avatar: `${import.meta.env.BASE_URL}images/avatars/priya.jpg`,
    timeAgo: '2h ago',
    subject: 'Physics',
    following: true,
    text: "Finished the full electromagnetism problem set. Problem 7 took three tries, but Gauss's law finally clicked once I drew the surface first.",
    mediaType: 'image',
    image: `${import.meta.env.BASE_URL}images/physics-notes.jpg`,
    likes: 128,
    liked: false,
    saved: false,
    comments: [
      { id: 'c1', author: 'Marcus Oyelaran', text: 'Drawing the Gaussian surface first saves so much pain!' },
      { id: 'c2', author: 'Aisha', text: 'Super clean notes too 🙌' },
    ],
    commentCount: 24,
  },
  {
    id: 'p2',
    authorId: 'tomas',
    authorName: 'Tomás Reyes',
    avatar: `${import.meta.env.BASE_URL}images/avatars/tomas.jpg`,
    timeAgo: '4h ago',
    subject: 'Chemistry',
    following: true,
    text: 'This 20-minute video explained SN1 vs SN2 better than my lecture did. Sharing for anyone in Chem Finals.',
    mediaType: 'video',
    videoDuration: '20:14',
    videoTitle: 'Reaction mechanisms: SN1 vs SN2',
    videoChannel: 'Chem Simplified · YouTube',
    likes: 86,
    liked: false,
    saved: false,
    comments: [
      { id: 'c3', author: 'Priya Nair', text: 'Bookmarking this right now for tonight!' },
    ],
    commentCount: 12,
  },
  {
    id: 'p3',
    authorId: 'hannah',
    authorName: 'Hannah Lee',
    avatar: `${import.meta.env.BASE_URL}images/avatars/hannah.jpg`,
    timeAgo: 'Yesterday',
    subject: 'Maths',
    following: true,
    text: "Day 21 of 6am focus sessions. I didn't feel like it at first, but the first 25 minutes always win. See you at the Maths Cohort session.",
    mediaType: 'streak',
    streakData: {
      days: '21',
      yesterday: '3h 10m',
      topSubject: 'Maths',
    },
    likes: 54,
    liked: false,
    saved: false,
    comments: [
      { id: 'c4', author: 'Aisha', text: '21 days straight is inspiring!' },
    ],
    commentCount: 9,
  },
  {
    id: 'p4',
    authorId: 'marcus',
    authorName: 'Marcus Oyelaran',
    avatar: `${import.meta.env.BASE_URL}images/avatars/marcus.jpg`,
    timeAgo: 'Yesterday',
    subject: 'Physics Night Owls',
    following: true,
    text: 'Whiteboard after the group session: Lagrangian mechanics in three steps. Photographed before we erased it.',
    mediaType: 'whiteboard',
    likes: 97,
    liked: false,
    saved: false,
    comments: [
      { id: 'c5', author: 'Daniel Brooks', text: 'Step 2 makes the generalized coordinates click.' },
    ],
    commentCount: 18,
  },
];

export function formatMinutesParts(totalMins) {
  const mins = Math.max(0, Math.round(totalMins));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return { h, m, mPadded: String(m).padStart(2, '0') };
}

export function formatMinutesCompact(totalMins) {
  const { h, m } = formatMinutesParts(totalMins);
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}
