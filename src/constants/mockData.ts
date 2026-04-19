import { ShieldCheck, Zap, Sparkles, Heart, Coffee, Music, Camera } from 'lucide-react';

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  vibeName: string;
  matchPercentage: number;
  tags: { label: string; icon: string; count: number; isSpecial?: boolean }[];
  mutualConnections: number;
  bio: string;
  recentActivity: string;
}

export const MOCK_USERS: UserProfile[] = [
  {
    id: 'u1',
    name: 'Elena Vance',
    avatar: 'https://picsum.photos/seed/elena/200/200',
    tier: 'Platinum',
    vibeName: 'The Insightful One',
    matchPercentage: 94,
    mutualConnections: 12,
    bio: "Deep conversations over dark roast. Always looking for the next hidden gem in Austin.",
    recentActivity: "Last seen at Radio Coffee",
    tags: [
      { label: 'Deep Thinker', icon: '🧠', count: 124 },
      { label: 'Inclusive', icon: '🤝', count: 89 },
      { label: 'Safe Presence', icon: '🛡️', count: 56, isSpecial: true }
    ]
  },
  {
    id: 'u2',
    name: 'Marcus Chen',
    avatar: 'https://picsum.photos/seed/marcus/200/200',
    tier: 'Gold',
    vibeName: 'The Hype Catalyst',
    matchPercentage: 88,
    mutualConnections: 5,
    bio: "If there's a dance floor, I'm on it. Bringing the energy to every squad.",
    recentActivity: "Checked in at Cheer Up Charlies",
    tags: [
      { label: 'Playful', icon: '🎲', count: 210 },
      { label: 'High Energy', icon: '🔥', count: 145 },
      { label: 'Wildcard', icon: '🃏', count: 34 }
    ]
  },
  {
    id: 'u3',
    name: 'Sarah Jenkins',
    avatar: 'https://picsum.photos/seed/sarah/200/200',
    tier: 'Silver',
    vibeName: 'The Calm Anchor',
    matchPercentage: 76,
    mutualConnections: 8,
    bio: "Weekend hiker, weekday bookworm. Let's find a quiet corner and talk about life.",
    recentActivity: "Joined 'Silent Book Club'",
    tags: [
      { label: 'Chill', icon: '🌿', count: 92 },
      { label: 'Conversationalist', icon: '🗣️', count: 67 },
      { label: 'Safe Presence', icon: '🛡️', count: 45, isSpecial: true }
    ]
  },
  {
    id: 'u4',
    name: 'Julian Ross',
    avatar: 'https://picsum.photos/seed/julian/200/200',
    tier: 'Bronze',
    vibeName: 'The Curious Explorer',
    matchPercentage: 82,
    mutualConnections: 3,
    bio: "New to the city. Exploring one neighborhood at a time. Show me your favorite spots!",
    recentActivity: "First check-in at Cosmic Coffee",
    tags: [
      { label: 'Adventurous', icon: '🗺️', count: 28 },
      { label: 'Foodie', icon: '🍕', count: 42 },
      { label: 'Inclusive', icon: '🤝', count: 15 }
    ]
  }
];

export const VIBE_ACTIONS = [
  { id: 'msg', label: 'Message', icon: 'MessageSquare', color: 'bg-purple-600' },
  { id: 'trust', label: 'Endorse', icon: 'ShieldCheck', color: 'bg-blue-600' },
  { id: 'vibe', label: 'Vibe Check', icon: 'Zap', color: 'bg-orange-500' },
  { id: 'invite', label: 'Invite to Squad', icon: 'Users', color: 'bg-emerald-600' }
];
