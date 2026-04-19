import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, 
  Info, 
  Flame, 
  Users, 
  ShieldCheck, 
  Lock, 
  MessageSquare, 
  UserPlus, 
  ChevronRight,
  Share2,
  Camera,
  Sparkles,
  X,
  Plus,
  Brain,
  Calendar,
  Heart,
  Zap
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { SettingsScreen, VibePlusUpsell } from './SettingsFlow';
import { VibeStrategist } from './VibeStrategist';
import { MOCK_USERS, UserProfile } from '@/src/constants/mockData';

// --- Types ---

type TrustTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum';

interface VibeTag {
  label: string;
  count: number;
  icon: string;
  isSpecial?: boolean;
}

interface MemoryMoment {
  id: number;
  sender: string;
  tag: string;
  event: string;
  photo: string;
  quote: string;
  time: string;
}

// --- Mock Data ---

const MY_TAGS: VibeTag[] = [
  { label: 'Conversationalist', count: 42, icon: '🗣️' },
  { label: 'Playful', count: 28, icon: '🎲' },
  { label: 'Safe Presence', count: 15, icon: '🛡️', isSpecial: true },
  { label: 'Inclusive', count: 22, icon: '🤝' },
  { label: 'Hype', count: 12, icon: '🔥' },
  { label: 'Chill', count: 35, icon: '🌿' },
];

const MY_MEMORIES: MemoryMoment[] = [
  {
    id: 1,
    sender: 'Sarah',
    tag: 'Playful',
    event: 'Silent Book Club',
    photo: 'https://picsum.photos/seed/mem1/400/400',
    quote: 'Remember the spilled drink incident?',
    time: '2 days ago'
  },
  {
    id: 2,
    sender: 'Marcus',
    tag: 'Deep Thinker',
    event: 'Radio Coffee Night',
    photo: 'https://picsum.photos/seed/mem2/400/400',
    quote: 'That talk about AI was mind-bending.',
    time: '1 week ago'
  }
];

// --- Components ---

const TierRing = ({ user, size = 'lg' }: { user: any; size?: 'sm' | 'lg' }) => {
  const colors = {
    Bronze: 'from-orange-700 to-orange-400',
    Silver: 'from-zinc-400 to-zinc-200',
    Gold: 'from-yellow-600 to-yellow-300',
    Platinum: 'from-cyan-400 via-white to-purple-400 animate-pulse-subtle'
  };

  const dimensions = size === 'lg' ? 'w-32 h-32' : 'w-12 h-12';

  return (
    <div className={cn("relative rounded-full p-1 bg-gradient-to-br", colors[user.tier as TrustTier], dimensions)}>
      <div className="w-full h-full rounded-full bg-zinc-950 p-1">
        <img 
          src={user.avatar} 
          className="w-full h-full rounded-full object-cover" 
          alt={user.name} 
        />
      </div>
    </div>
  );
};

const TrustPointsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md px-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass-card w-full max-w-sm p-8 relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/10 rounded-full">
          <X className="w-5 h-5" />
        </button>
        <h3 className="text-2xl font-black mb-6">Trust Points</h3>
        <div className="space-y-4">
          {[
            { label: 'Attend Event', points: '+50' },
            { label: 'Get Validated', points: '+20' },
            { label: 'Host Event', points: '+100' },
            { label: 'Streak Bonus', points: '+10/day' },
          ].map(item => (
            <div key={item.label} className="flex justify-between items-center p-4 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-2xl">
              <span className="font-bold text-white/70">{item.label}</span>
              <span className="font-black text-green-500">{item.points}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const TagCloud = ({ tags }: { tags: VibeTag[] }) => {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {tags.map(tag => {
        const size = tag.count > 30 ? 'text-lg px-5 py-2.5' : tag.count > 20 ? 'text-sm px-4 py-2' : 'text-xs px-3 py-1.5';
        const weight = tag.count > 30 ? 'font-black' : 'font-bold';
        
        return (
          <button 
            key={tag.label}
            className={cn(
              "glass-tile flex items-center gap-2 transition-all active:scale-95",
              size,
              weight,
              tag.isSpecial && "border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.2)]"
            )}
          >
            <span>{tag.icon}</span>
            <span>{tag.label}</span>
          </button>
        );
      })}
    </div>
  );
};

const MemoryLock = ({ memories }: { memories: MemoryMoment[] }) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  if (memories.length === 0) {
    return (
      <div className="glass-card p-12 text-center space-y-4">
        <div className="w-16 h-16 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8 text-white/20" />
        </div>
        <p className="text-white/40 font-bold italic">No memories yet. Attend an event and make some!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {memories.map(mem => (
        <div key={mem.id} className="glass-card overflow-hidden">
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">
                  {mem.sender} validated you as '{mem.tag}'
                </p>
                <p className="text-xs font-bold text-white/60">at {mem.event}</p>
              </div>
              <span className="text-[10px] font-bold text-white/20">{mem.time}</span>
            </div>

            <div className="flex gap-4 items-center">
              <button 
                onClick={() => setExpandedId(expandedId === mem.id ? null : mem.id)}
                className="relative w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 group"
              >
                <img 
                  src={mem.photo} 
                  className={cn(
                    "w-full h-full object-cover transition-all duration-500",
                    expandedId !== mem.id && "blur-md scale-110"
                  )} 
                  alt="" 
                />
                {expandedId !== mem.id && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <Camera className="w-5 h-5 text-white/50" />
                  </div>
                )}
              </button>
              <div className="flex-1 italic text-sm text-white/70 leading-relaxed">
                "{mem.quote}"
              </div>
            </div>
          </div>
          
          <AnimatePresence>
            {expandedId === mem.id && (
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                exit={{ height: 0 }}
                className="overflow-hidden bg-white/10 backdrop-blur-[25px]"
              >
                <img src={mem.photo} className="w-full h-64 object-cover" alt="" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

const LifestyleSection = ({ user }: { user: any }) => {
  const mockEvents = [
    { name: 'Indie Game Night', date: 'Fri, 8:00 PM', icon: '🎮' },
    { name: 'Sunset Yoga', date: 'Sat, 6:30 PM', icon: '🧘' }
  ];

  const mockSquads = [
    { name: 'Eastside Explorers', members: 12, icon: '🏙️' },
    { name: 'Deep Convo Club', members: 5, icon: '🧠' }
  ];

  return (
    <div className="space-y-8">
      {/* Upcoming Events */}
      <section className="px-6 space-y-4">
        <div className="flex justify-between items-center px-2">
          <h3 className="text-xs font-black text-white/40 uppercase tracking-widest">Lifestyle: Events</h3>
          <button className="text-[10px] font-bold text-white/40">View Calendar</button>
        </div>
        <div className="grid gap-3">
          {mockEvents.map(event => (
            <div key={event.name} className="glass-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl">
                  {event.icon}
                </div>
                <div>
                  <p className="font-bold text-sm">{event.name}</p>
                  <p className="text-xs text-white/40">{event.date}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-white/20" />
            </div>
          ))}
        </div>
      </section>

      {/* My Squads */}
      <section className="px-6 space-y-4">
        <div className="flex justify-between items-center px-2">
          <h3 className="text-xs font-black text-white/40 uppercase tracking-widest">Lifestyle: Squads</h3>
          <button className="text-[10px] font-bold text-white/40">Manage</button>
        </div>
        <div className="grid gap-3">
          {mockSquads.map(squad => (
            <div key={squad.name} className="glass-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl">
                  {squad.icon}
                </div>
                <div>
                  <p className="font-bold text-sm">{squad.name}</p>
                  <p className="text-xs text-white/40">{squad.members} members</p>
                </div>
              </div>
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/sq${i}/100/100`} className="w-6 h-6 rounded-full border border-zinc-950" alt="" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const CreatePersonaModal = ({ isOpen, onClose, onCreate }: { isOpen: boolean; onClose: () => void; onCreate: (persona: any) => void }) => {
  const [name, setName] = useState('');
  const [vibe, setVibe] = useState('Conversationalist');
  const [avatar, setAvatar] = useState('https://picsum.photos/seed/new-p/200/200');
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const generateAvatar = () => {
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => {
      const seed = Math.random().toString(36).substring(7);
      setAvatar(`https://api.dicebear.com/7.x/abstract/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9`);
      setIsGenerating(false);
    }, 1000);
  };

  const handleCreate = () => {
    if (!name) return;
    onCreate({
      id: `p-${Date.now()}`,
      name,
      vibeName: vibe,
      avatar,
      tier: 'Bronze',
      tags: [{ label: vibe, icon: '✨', count: 0 }],
      mutualConnections: 0,
      bio: `This is my ${vibe} persona.`,
      recentActivity: 'Persona created'
    });
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-xl px-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass-card w-full max-w-md p-8 space-y-8 relative overflow-hidden"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/10 rounded-full">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-4">
          <h2 className="text-3xl font-black tracking-tight">Create Persona</h2>
          <p className="text-white/40 text-sm">Switch identities for different contexts.</p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-br from-purple-500 to-indigo-600">
              <div className="w-full h-full rounded-full bg-zinc-950 p-1 relative overflow-hidden">
                {isGenerating ? (
                  <div className="w-full h-full flex items-center justify-center bg-white/5 animate-pulse">
                    <Sparkles className="w-8 h-8 text-white/20" />
                  </div>
                ) : (
                  <img src={avatar} className="w-full h-full rounded-full object-cover" alt="Preview" />
                )}
              </div>
            </div>
            <button 
              onClick={generateAvatar}
              className="absolute -bottom-2 -right-2 p-3 bg-white text-zinc-950 rounded-full shadow-xl active:scale-95 transition-all"
            >
              <Sparkles className="w-5 h-5" />
            </button>
          </div>

          <div className="w-full space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-1">Persona Name</label>
              <input 
                type="text" 
                placeholder="e.g., Party Mode, Work Vibe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-purple-500 focus:outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-1">Core Vibe</label>
              <div className="grid grid-cols-2 gap-2">
                {['Playful', 'Chill', 'Deep Thinker', 'Adventurous'].map(v => (
                  <button 
                    key={v}
                    onClick={() => setVibe(v)}
                    className={cn(
                      "py-3 rounded-xl border text-xs font-bold transition-all",
                      vibe === v ? "bg-white text-zinc-950 border-white" : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                    )}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={handleCreate}
          disabled={!name}
          className="w-full py-5 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-purple-500/20 disabled:opacity-50 active:scale-[0.98] transition-all"
        >
          Activate Persona
        </button>
      </motion.div>
    </motion.div>
  );
};

// --- Main Views ---

const OwnProfileView = ({ user }: { user: any }) => {
  const [isPointsModalOpen, setIsPointsModalOpen] = useState(false);

  return (
    <motion.div 
      key={user.id}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="space-y-10 pb-32"
    >
      {/* Header Section */}
      <section className="flex flex-col items-center text-center pt-8">
        <TierRing user={user} />
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-center gap-2">
            <h2 className="text-3xl font-black tracking-tight">{user.name}</h2>
            <button className="p-1.5 bg-white/10 rounded-full">
              <Info className="w-3.5 h-3.5 text-white/40" />
            </button>
          </div>
          <p className="text-xs font-black text-yellow-500 uppercase tracking-[3px]">{user.vibeName}</p>
        </div>

        <div className="mt-8 w-full max-w-xs space-y-3">
          <div className="flex justify-between items-center px-2">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span className="text-xs font-bold">14 Day Vibe Streak</span>
            </div>
            <span className="text-[10px] font-bold text-white/30">3 days to 20-day streak</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '70%' }}
              className="h-full bg-gradient-to-r from-orange-500 to-yellow-500" 
            />
          </div>
        </div>
      </section>

      {/* Trust Tier Progress */}
      <section className="px-6">
        <button 
          onClick={() => setIsPointsModalOpen(true)}
          className="w-full glass-card p-6 text-left space-y-4 active:scale-[0.98] transition-all"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-black text-white/40 uppercase tracking-widest">Trust Tier Progress</h3>
            <span className="text-xs font-bold text-white/60">850/1000 to Platinum</span>
          </div>
          <div className="w-full h-3 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '85%' }}
              className="h-full bg-gradient-to-r from-yellow-500 via-white to-purple-400" 
            />
          </div>
          <p className="text-[10px] font-bold text-white/30 text-center">Tap to see how to earn points</p>
        </button>
      </section>

      {/* Lifestyle Section */}
      <LifestyleSection user={user} />

      {/* Vibe DNA Section */}
      <section className="px-6 space-y-6">
        <h3 className="text-xs font-black text-white/40 uppercase tracking-widest px-2">Vibe DNA</h3>
        <TagCloud tags={user.tags || MY_TAGS} />
      </section>

      {/* Trust Chain Network */}
      <section className="px-6 space-y-4">
        <div className="flex justify-between items-center px-2">
          <h3 className="text-xs font-black text-white/40 uppercase tracking-widest">Trust Chain Network</h3>
          <button className="text-[10px] font-bold text-white/40 flex items-center gap-1">
            Graph View <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="glass-card p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://picsum.photos/seed/conn${i}/100/100`} className="w-10 h-10 rounded-full border-2 border-zinc-950" alt="" />
              ))}
            </div>
            <p className="text-sm font-bold">{user.mutualConnections || 23} Trust Chain connections</p>
          </div>
          <button className="p-3 bg-white/10 rounded-full">
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Memory Lock */}
      <section className="px-6 space-y-6">
        <h3 className="text-xs font-black text-white/40 uppercase tracking-widest px-2">Memory Lock</h3>
        <MemoryLock memories={MY_MEMORIES} />
      </section>

      <TrustPointsModal isOpen={isPointsModalOpen} onClose={() => setIsPointsModalOpen(false)} />
    </motion.div>
  );
};

const profileVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: { 
    x: 0, 
    opacity: 1,
    transition: {
      type: 'spring',
      damping: 25,
      stiffness: 200,
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  },
  exit: { 
    x: '100%', 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

const profileItemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0 }
};

const PublicProfileView = ({ user, onBack }: { user: any; onBack: () => void }) => {
  return (
    <motion.div 
      variants={profileVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[110] bg-zinc-950 overflow-y-auto hide-scrollbar pb-32"
    >
      <motion.div variants={profileItemVariants} className="sticky top-0 z-50 p-6 flex justify-between items-center bg-zinc-950/50 backdrop-blur-xl">
        <button onClick={onBack} className="p-3 bg-white/10 rounded-full">
          <ChevronRight className="w-6 h-6 rotate-180" />
        </button>
        <button className="p-3 bg-white/10 rounded-full">
          <Share2 className="w-6 h-6" />
        </button>
      </motion.div>

      <div className="px-6 space-y-10">
        <motion.section variants={profileItemVariants} className="flex flex-col items-center text-center pt-4">
          <TierRing user={user} />
          <div className="mt-6 space-y-2">
            <h2 className="text-3xl font-black tracking-tight">{user.name}</h2>
            <p className="text-xs font-black text-yellow-500 uppercase tracking-[3px]">{user.vibeName}</p>
          </div>

          <div className="mt-8 glass-card p-6 w-full border-l-4 border-l-purple-500 text-left">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h3 className="font-black text-lg">94% Vibe Match</h3>
            </div>
            <p className="text-sm text-white/60">You and {user.name} both value Deep Conversations and Playful Energy.</p>
          </div>
        </motion.section>

        <motion.section variants={profileItemVariants} className="space-y-4">
          <h3 className="text-xs font-black text-white/40 uppercase tracking-widest px-2">Vibe DNA</h3>
          <div className="flex flex-wrap gap-2 justify-center">
            {user.tags.map((tag: any) => (
              <div key={tag.label} className="glass-tile px-4 py-2 flex items-center gap-2 text-sm font-bold">
                <span>{tag.icon}</span>
                <span>{tag.label}</span>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section variants={profileItemVariants} className="space-y-4">
          <h3 className="text-xs font-black text-white/40 uppercase tracking-widest px-2">Mutual Connections</h3>
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/mut${i}/100/100`} className="w-10 h-10 rounded-full border-2 border-zinc-950" alt="" />
                ))}
              </div>
              <p className="text-sm font-bold">🔗 You both know Sarah and Marcus.</p>
            </div>
            <div className="pt-4 border-t border-white/5 flex items-center gap-3">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-sm">👥</div>
              <p className="text-sm font-bold text-white/60">You're both in 'Weekend Explorers'.</p>
            </div>
          </div>
        </motion.section>

        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.6 }}
          className="fixed bottom-0 left-0 w-full p-8 bg-zinc-950/80 backdrop-blur-2xl border-t border-white/5 flex gap-4 z-50"
        >
          <button className="flex-1 py-4 bg-white text-zinc-950 rounded-2xl font-black text-lg flex items-center justify-center gap-2">
            <MessageSquare className="w-5 h-5" /> Message
          </button>
          <button className="p-4 bg-white/10 border border-white/20 rounded-2xl">
            <UserPlus className="w-6 h-6" />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default function PassportScreen({ userName }: { userName: string }) {
  const [viewingPublic, setViewingPublic] = useState<any>(null);
  const [viewingSettings, setViewingSettings] = useState(false);
  const [viewingVibePlus, setViewingVibePlus] = useState(false);
  const [viewingStrategist, setViewingStrategist] = useState(false);
  const [isCreatePersonaOpen, setIsCreatePersonaOpen] = useState(false);
  
  // My Personas state
  const [myPersonas, setMyPersonas] = useState<any[]>([
    {
      id: 'me',
      name: userName,
      avatar: 'https://picsum.photos/seed/user-me/200/200',
      tier: 'Gold',
      vibeName: 'The Welcoming One',
      tags: MY_TAGS,
      mutualConnections: 23,
      bio: "Building the vibe, one connection at a time.",
      recentActivity: "Just updated my Vibe DNA"
    }
  ]);

  const [selectedIdentityId, setSelectedIdentityId] = useState('me');

  const activeUser = [...myPersonas, ...MOCK_USERS].find(u => u.id === selectedIdentityId) || myPersonas[0];

  const handleCreatePersona = (newPersona: any) => {
    setMyPersonas(prev => [...prev, newPersona]);
    setSelectedIdentityId(newPersona.id);
  };

  return (
    <div className="min-h-screen bg-zinc-950 overflow-y-auto hide-scrollbar">
      {/* Top Nav */}
      <div className="sticky top-0 z-50 bg-zinc-950/50 backdrop-blur-xl border-b border-white/5 px-6 py-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-black tracking-tight">Passport</h1>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setViewingStrategist(true)}
              className="p-2 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full border border-white/20 shadow-lg shadow-purple-500/20"
            >
              <Brain className="w-5 h-5 text-white" />
            </button>
            <button 
              onClick={() => setViewingSettings(true)}
              className="p-2 bg-white/10 rounded-full border border-white/20"
            >
              <Settings className="w-5 h-5 text-white/70" />
            </button>
          </div>
        </div>

        {/* Identity Switcher */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {/* Add Persona Button */}
          <button 
            onClick={() => setIsCreatePersonaOpen(true)}
            className="flex-shrink-0 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/40 hover:bg-white/20 transition-all active:scale-95"
          >
            <Plus className="w-5 h-5" />
          </button>

          {/* My Identities */}
          <div className="flex gap-2 border-r border-white/10 pr-2">
            {myPersonas.map(persona => (
              <button 
                key={persona.id}
                onClick={() => setSelectedIdentityId(persona.id)}
                className={cn(
                  "flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all",
                  selectedIdentityId === persona.id ? "bg-white text-zinc-950 border-white" : "bg-white/5 border-white/10 text-white/40"
                )}
              >
                <img src={persona.avatar} className="w-5 h-5 rounded-full" alt="" />
                <span className="text-[10px] font-black uppercase tracking-widest">
                  {persona.id === 'me' ? 'Me' : persona.name.split(' ')[0]}
                </span>
                {persona.id !== 'me' && <Sparkles className="w-2.5 h-2.5" />}
              </button>
            ))}
          </div>

          {/* AI Users */}
          <div className="flex gap-2 opacity-50">
            {MOCK_USERS.map(user => (
              <button 
                key={user.id}
                onClick={() => setSelectedIdentityId(user.id)}
                className={cn(
                  "flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all",
                  selectedIdentityId === user.id ? "bg-white text-zinc-950 border-white" : "bg-white/5 border-white/10 text-white/40"
                )}
              >
                <img src={user.avatar} className="w-5 h-5 rounded-full" alt="" />
                <span className="text-[10px] font-black uppercase tracking-widest">{user.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <OwnProfileView user={activeUser} />

      <AnimatePresence>
        {isCreatePersonaOpen && (
          <CreatePersonaModal 
            isOpen={isCreatePersonaOpen} 
            onClose={() => setIsCreatePersonaOpen(false)} 
            onCreate={handleCreatePersona}
          />
        )}
        {viewingPublic && (
          <PublicProfileView user={viewingPublic} onBack={() => setViewingPublic(null)} />
        )}
        {viewingSettings && (
          <SettingsScreen 
            onBack={() => setViewingSettings(false)} 
            onVibePlusClick={() => setViewingVibePlus(true)}
          />
        )}
        {viewingVibePlus && (
          <VibePlusUpsell onBack={() => setViewingVibePlus(false)} />
        )}
        {viewingStrategist && (
          <VibeStrategist onBack={() => setViewingStrategist(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
