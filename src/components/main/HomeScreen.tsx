import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  MapPin, 
  Flame, 
  Bell, 
  Search, 
  ChevronRight, 
  MessageSquare, 
  Calendar,
  Clock,
  ShieldCheck,
  Zap,
  Sparkles,
  Shield
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { CheckInModal, VibeBoostModal } from './CheckInFlow';
import { MOCK_USERS, UserProfile } from '@/src/constants/mockData';
import { UserDetailView } from './UserDetailView';

// --- Mock Data ---

const BEACONS = [
  {
    id: 1,
    user: { name: 'Sarah', avatar: 'https://picsum.photos/seed/sarah/100/100', badge: 'gold' },
    vibe: 'Playful energy',
    venue: 'Eastside Pies',
    neighborhood: 'East Austin',
    timeLeft: 'Next 45 mins',
    isUrgent: false
  },
  {
    id: 2,
    user: { name: 'Marcus', avatar: 'https://picsum.photos/seed/marcus/100/100', badge: 'silver' },
    vibe: 'Deep convo',
    venue: 'Radio Coffee',
    neighborhood: 'South Austin',
    timeLeft: 'Leaving soon',
    isUrgent: true
  },
  {
    id: 3,
    user: { name: 'Elena', avatar: 'https://picsum.photos/seed/elena/100/100', badge: 'gold' },
    vibe: 'Chill presence',
    venue: 'Zilker Park',
    neighborhood: 'Barton Hills',
    timeLeft: 'Next 2 hours',
    isUrgent: false
  }
];

const UPCOMING_EVENT = {
  name: 'Silent Book Club',
  date: 'Tomorrow 7:00 PM',
  image: 'https://picsum.photos/seed/bookclub/800/600',
  vibeColor: 'from-blue-600/40 to-indigo-900/60',
  attendees: [
    { avatar: 'https://picsum.photos/seed/a1/100/100', match: 92 },
    { avatar: 'https://picsum.photos/seed/a2/100/100', match: 88 },
    { avatar: 'https://picsum.photos/seed/a3/100/100', match: 95 },
    { avatar: 'https://picsum.photos/seed/a4/100/100', match: 84 },
  ],
  lobbyStatus: 'Lobby opens in 4 hours',
  lobbyProgress: 60,
  isLobbyOpen: false
};

const SUGGESTIONS = [
  {
    id: 1,
    name: 'Sunset Yoga Flow',
    host: 'Maya',
    image: 'https://picsum.photos/seed/yoga/600/800',
    vibeColor: 'from-orange-500/40 to-pink-600/60',
    match: 94,
    time: 'Sat, 6:30 PM'
  },
  {
    id: 2,
    name: 'Indie Game Night',
    host: 'Leo',
    image: 'https://picsum.photos/seed/gaming/600/800',
    vibeColor: 'from-purple-600/40 to-blue-900/60',
    match: 89,
    time: 'Fri, 8:00 PM'
  }
];

// --- Components ---

const StickyHeader = ({ userName, streak }: { userName: string; streak: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="sticky top-0 z-50 w-full bg-zinc-950/50 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
      <button className="flex items-center gap-2 bg-white/10 backdrop-blur-[25px] border border-white/20 px-3 py-1.5 rounded-full">
        <MapPin className="w-4 h-4 text-white/70" />
        <span className="text-sm font-bold">Austin, TX</span>
        <span className="text-[10px] opacity-50">▼</span>
      </button>

      <div className="flex items-center gap-4">
        <div 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 backdrop-blur-[25px] border border-white/20 p-2 rounded-full flex items-center gap-1.5 cursor-help"
          >
            <div className="relative">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              {streak > 5 && (
                <motion.div 
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 bg-orange-500 rounded-full blur-sm"
                />
              )}
            </div>
            <span className="text-sm font-black tracking-tighter">{streak}</span>
          </motion.div>

          {/* Tooltip */}
          <AnimatePresence>
            {isHovered && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 5, scale: 0.95 }}
                className="absolute top-full right-0 mt-3 w-56 z-[100] pointer-events-none"
              >
                <div className="glass-card p-4 shadow-2xl border-white/20 bg-zinc-900/90 backdrop-blur-2xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center">
                      <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
                    </div>
                    <div>
                      <p className="font-black text-sm">{streak} Day Streak!</p>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Vibe Consistency</p>
                    </div>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">
                    You've checked in {streak} days in a row. 2 more days to reach <span className="text-orange-400 font-bold">Bronze Tier</span>.
                  </p>
                  <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(streak / 7) * 100}%` }}
                      className="h-full bg-gradient-to-r from-orange-500 to-yellow-500"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button className="relative bg-white/10 backdrop-blur-[25px] border border-white/20 p-2 rounded-full">
          <Bell className="w-5 h-5 text-white/70" />
          <div className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-zinc-950" />
        </button>

        <button className="w-9 h-9 rounded-full border-2 border-white/20 overflow-hidden">
          <img src="https://picsum.photos/seed/user-me/100/100" alt="Profile" className="w-full h-full object-cover" />
        </button>
      </div>
    </div>
  );
};

const DailyVibeCard = ({ userName }: { userName: string }) => {
  const [selection, setSelection] = useState<'wind' | 'turn' | null>(null);
  const [timeOfDay, setTimeOfDay] = useState<'morning' | 'afternoon' | 'evening' | 'night'>('morning');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) setTimeOfDay('morning');
    else if (hour >= 12 && hour < 17) setTimeOfDay('afternoon');
    else if (hour >= 17 && hour < 21) setTimeOfDay('evening');
    else setTimeOfDay('night');
  }, []);

  const greeting = {
    morning: 'Good Morning',
    afternoon: 'Good Afternoon',
    evening: 'Good Evening',
    night: 'Good Night'
  }[timeOfDay];

  const gradientClass = {
    morning: 'vibe-gradient-morning',
    afternoon: 'vibe-gradient-afternoon',
    evening: 'vibe-gradient-evening',
    night: 'vibe-gradient-night'
  }[timeOfDay];

  return (
    <div className={cn("w-full rounded-[40px] p-8 relative overflow-hidden shadow-2xl", gradientClass)}>
      <AnimatePresence mode="wait">
        {!selection ? (
          <motion.div
            key="prompt"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative z-10"
          >
            <p className="text-white/70 font-bold text-sm mb-1">{greeting}, {userName}.</p>
            <h2 className="text-3xl font-black tracking-tight text-white mb-8">What's your energy for tonight?</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setSelection('wind')}
                className="bg-blue-500/20 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col items-center gap-2 hover:bg-blue-500/30 transition-all active:scale-95"
              >
                <span className="text-3xl">🍷</span>
                <span className="font-bold text-white">Wind Down</span>
              </button>
              <button 
                onClick={() => setSelection('turn')}
                className="bg-orange-500/20 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col items-center gap-2 hover:bg-orange-500/30 transition-all active:scale-95"
              >
                <span className="text-3xl">🎸</span>
                <span className="font-bold text-white">Turn Up</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 text-center py-4"
          >
            <div className="text-5xl mb-4">{selection === 'wind' ? '🍷' : '🎸'}</div>
            <p className="text-2xl font-black text-white mb-2">73% of East Austin is in {selection === 'wind' ? 'Wind Down' : 'Turn Up'} mode.</p>
            <p className="text-white/70 text-sm mb-6">The Vibe Map is updated. Check out these chill spots.</p>
            <button className="inline-flex items-center gap-2 bg-white text-zinc-950 px-6 py-3 rounded-full font-bold text-sm shadow-xl">
              View Map <ChevronRight className="w-4 h-4" />
            </button>
            
            <div className="mt-4">
              <button onClick={() => setSelection(null)} className="text-white/40 text-xs font-bold hover:text-white underline underline-offset-4">Change</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FlashBeacons = ({ onUserClick }: { onUserClick: (user: UserProfile) => void }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-2">
        <h3 className="font-black text-lg flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500 fill-yellow-500" />
          Beacons near you <span className="text-white/30 font-bold text-sm">(Trusted only)</span>
        </h3>
        <button className="text-xs font-bold text-white/50 hover:text-white">See All</button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar px-2">
        {MOCK_USERS.map((user) => (
          <div 
            key={user.id} 
            onClick={() => onUserClick(user)}
            className="min-w-[280px] glass-card p-5 space-y-4 cursor-pointer active:scale-[0.98] transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={user.avatar} className="w-10 h-10 rounded-full border border-white/20" alt="" />
                <div>
                  <div className="flex items-center gap-1">
                    <p className="font-bold text-sm">{user.name}</p>
                    <ShieldCheck className="w-3.5 h-3.5 text-yellow-500" />
                  </div>
                  <div className="bg-white/10 backdrop-blur-[25px] border border-white/20 px-2 py-0.5 rounded-full inline-block">
                    <span className="text-[10px] font-bold text-white/70">{user.tags[0].label}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <p className="font-bold text-sm flex items-center gap-1.5">
                🍕 {user.recentActivity.split('at ')[1] || 'Nearby'}
              </p>
              <p className="text-xs text-white/40">East Austin</p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-white/40">
                Next 45 mins
              </span>
              <button className="px-4 py-2 rounded-full border border-white/20 text-xs font-bold hover:bg-white hover:text-zinc-950 transition-all">
                Join for 1 drink
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const YourNextVibe = ({ onEventClick }: { onEventClick: (event: any) => void }) => {
  return (
    <div 
      onClick={() => onEventClick(UPCOMING_EVENT)}
      className={cn(
        "glass-card p-0 overflow-hidden relative group cursor-pointer active:scale-[0.98] transition-all",
      )}
    >
      {/* Dynamic Vibe Gradient Background */}
      <div className={cn("absolute inset-0 bg-gradient-to-br z-0 opacity-40 group-hover:opacity-60 transition-opacity", UPCOMING_EVENT.vibeColor)} />
      
      <div className="relative z-10 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-lg">Your Next Vibe</h3>
          <span className="text-[10px] font-black bg-white/20 px-2 py-1 rounded-full uppercase tracking-widest backdrop-blur-md">Confirmed</span>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border border-white/20 shadow-xl">
              <img src={UPCOMING_EVENT.image} className="w-full h-full object-cover" alt="" />
            </div>
            <div>
              <h4 className="font-black text-xl tracking-tight text-white mb-0.5">{UPCOMING_EVENT.name}</h4>
              <p className="text-sm font-bold text-white/50 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {UPCOMING_EVENT.date}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex -space-x-3">
              {UPCOMING_EVENT.attendees.map((a, i) => (
                <div key={i} className="relative">
                  <img src={a.avatar} className="w-10 h-10 rounded-full border-2 border-zinc-900" alt="" />
                  <div className="absolute -bottom-1 -right-1 bg-green-500 text-[8px] font-black text-zinc-950 px-1 rounded-full border border-zinc-900 shadow-sm">
                    {a.match}%
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 mb-1">
                <MessageSquare className="w-4 h-4 text-white" />
                <span className="text-xs font-bold text-white">12 new</span>
              </div>
              <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '60%' }}
                  className="h-full bg-white" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SuggestedForYou = ({ onEventClick, scrollY }: { onEventClick: (event: any) => void; scrollY: any }) => {
  return (
    <div className="space-y-4">
      <h3 className="font-black text-lg px-2 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-purple-400" />
        Suggested for You
      </h3>

      <div className="space-y-6 px-2">
        {SUGGESTIONS.map((event, index) => (
          <SuggestedEventCard 
            key={event.id} 
            event={event} 
            onEventClick={onEventClick} 
            scrollY={scrollY}
          />
        ))}
      </div>
    </div>
  );
};

interface SuggestedEventCardProps {
  key?: React.Key;
  event: any;
  onEventClick: (event: any) => void;
  scrollY: any;
}

const SuggestedEventCard = ({ event, onEventClick, scrollY }: SuggestedEventCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Create a localized parallax effect for the image
  const y = useTransform(scrollY, [0, 1], [0, -60]);

  return (
    <motion.div 
      ref={cardRef}
      onClick={() => onEventClick(event)} 
      className="glass-card overflow-hidden flex flex-col cursor-pointer active:scale-[0.98] transition-all group relative border-white/5"
    >
      {/* Event Image with Parallax effect */}
      <div className="h-56 overflow-hidden relative">
        <motion.img 
          src={event.image} 
          style={{ y }}
          className="w-full h-[140%] object-cover absolute top-0" 
          alt="" 
        />
        <div className={cn("absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-80 z-10")} />
        
        {/* Vibe Badge */}
        <div className="absolute top-4 right-4 z-20">
          <span className="text-[10px] font-black bg-white/10 backdrop-blur-xl border border-white/20 px-3 py-1.5 rounded-full uppercase tracking-widest text-white shadow-xl">
            Match: {event.match}%
          </span>
        </div>

        <div className="absolute bottom-5 left-5 z-20">
          <h4 className="text-3xl font-black text-white tracking-tighter leading-none mb-2">{event.name}</h4>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest flex items-center gap-1">
              <Clock className="w-3 h-3" /> {event.time}
            </span>
          </div>
        </div>
      </div>

      {/* Vibe-driven Background Highlight */}
      <div className={cn("absolute inset-x-0 bottom-0 h-1.5 z-0 opacity-60", event.vibeColor.replace('from-', 'bg-').split(' ')[0])} />

      <div className="p-5 relative z-10 flex justify-between items-center bg-white/[0.03] backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-white/20 p-0.5">
            <img src={`https://picsum.photos/seed/host${event.id}/100/100`} className="w-full h-full rounded-full object-cover" alt="" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Host</p>
            <p className="text-sm font-black text-white">{event.host}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <img key={i} src={`https://picsum.photos/seed/mini${i * event.id}/50/50`} className="w-6 h-6 rounded-full border border-zinc-950" />
            ))}
          </div>
          <button className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white group-hover:text-zinc-950 transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main ---

export default function HomeScreen({ userName, hideNav, onEventClick }: { userName: string; hideNav?: boolean; onEventClick: (event: any) => void }) {
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showBoost, setShowBoost] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [streak, setStreak] = useState(14);
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    container: scrollRef,
  });

  const mockVenue = {
    name: "Cosmic Coffee",
    logo: "https://picsum.photos/seed/cosmic/200/200",
    isPartner: true
  };

  const handleCheckInConfirm = () => {
    setShowCheckIn(false);
    setShowConfetti(true);
    setStreak(prev => prev + 1);
    // Simulate haptic/confetti duration
    setTimeout(() => {
      setShowConfetti(false);
      setShowBoost(true);
    }, 2000);
  };

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto hide-scrollbar pb-32 relative">
      <AnimatePresence>
        {showConfetti && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] pointer-events-none flex items-center justify-center bg-purple-500/10 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1.5, rotate: 0 }}
              className="text-8xl"
            >
              🎉✨🎊
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <StickyHeader userName={userName} streak={streak} />
      
      <main className="px-6 py-8 space-y-10">
        <section className="px-2">
          <button 
            onClick={() => setShowCheckIn(true)}
            className="w-full py-5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-[32px] font-black text-lg shadow-2xl shadow-purple-500/30 flex items-center justify-center gap-3 active:scale-95 transition-all border border-white/20"
          >
            <MapPin className="w-6 h-6" /> Check In @ Cosmic Coffee
          </button>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <DailyVibeCard userName={userName} />
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <FlashBeacons onUserClick={setSelectedUser} />
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <YourNextVibe onEventClick={onEventClick} />
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <SuggestedForYou onEventClick={onEventClick} scrollY={scrollYProgress} />
        </motion.section>
      </main>

      <CheckInModal 
        isOpen={showCheckIn} 
        onClose={() => setShowCheckIn(false)} 
        venue={mockVenue}
        onConfirm={handleCheckInConfirm}
      />

      <VibeBoostModal 
        isOpen={showBoost} 
        onClose={() => setShowBoost(false)} 
        venue={mockVenue}
      />

      <AnimatePresence>
        {selectedUser && (
          <UserDetailView 
            user={selectedUser} 
            onClose={() => setSelectedUser(null)} 
            onAction={(action, id) => console.log(action, id)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
