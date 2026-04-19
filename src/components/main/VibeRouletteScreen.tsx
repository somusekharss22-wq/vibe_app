import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Clock, 
  MapPin, 
  Check, 
  X, 
  Star, 
  ChevronRight,
  Bell,
  Calendar,
  Coffee,
  Zap
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

// --- Mock Data ---

const PAST_ROULETTES = [
  { id: 1, date: 'Oct 12', venue: 'Radio Coffee', rating: 5, vibe: 'Deep Thinkers' },
  { id: 2, date: 'Oct 5', venue: 'The Buzz Mill', rating: 4, vibe: 'Playful' },
];

const AVAILABILITY_OPTIONS = [
  "Weekday Evenings",
  "Weekend Afternoons",
  "Weekend Nights",
  "Any Time"
];

// --- Components ---

const RouletteInvitation = ({ isOpen, onAccept, onSkip }: { isOpen: boolean; onAccept: () => void; onSkip: () => void }) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-xl flex items-center justify-center px-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass-card w-full max-w-sm p-8 space-y-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-3xl -mr-16 -mt-16" />
        
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-purple-500/20">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-black tracking-tight">Roulette Locked</h3>
            <p className="text-white/40 font-bold uppercase tracking-widest text-[10px] mt-1">Tonight @ 7:30 PM</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-tile p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
              <Coffee className="w-5 h-5 text-white/70" />
            </div>
            <div>
              <p className="font-bold text-sm">Cosmic Coffee</p>
              <p className="text-[10px] font-bold text-white/30">South Congress</p>
            </div>
          </div>

          <div className="glass-tile p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Vibe Preview</span>
              <span className="text-[10px] font-bold text-purple-400">5 attendees</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Deep Thinkers', 'Wildcards'].map(v => (
                <span key={v} className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded-lg text-[10px] font-bold text-purple-300">
                  {v}
                </span>
              ))}
            </div>
            <p className="text-xs italic text-white/60 pt-2 border-t border-white/5">
              "Look for the Blue Candle on the table."
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button 
            onClick={onAccept}
            className="w-full py-4 bg-white text-zinc-950 rounded-2xl font-black text-lg shadow-xl active:scale-95 transition-all"
          >
            I'm in
          </button>
          <button 
            onClick={onSkip}
            className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-white/40 hover:bg-white/10 transition-all"
          >
            Skip this one
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const PostRouletteScreen = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [rating, setRating] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[130] bg-zinc-950 flex flex-col items-center justify-center px-8 text-center"
    >
      <div className="mesh-background opacity-30" />
      
      <div className="relative z-10 space-y-12 w-full max-w-sm">
        <div className="space-y-4">
          <div className="w-24 h-24 bg-white/10 backdrop-blur-3xl rounded-[40px] flex items-center justify-center mx-auto border border-white/20">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-black tracking-tight">How was your Roulette?</h2>
          <p className="text-white/40 font-medium">Your feedback helps us match you better next time.</p>
        </div>

        <div className="flex justify-between gap-2">
          {['☹️', '😐', '🙂', '😍'].map(emoji => (
            <button 
              key={emoji}
              onClick={() => setRating(emoji)}
              className={cn(
                "w-16 h-16 text-3xl glass-tile flex items-center justify-center rounded-3xl transition-all",
                rating === emoji ? "bg-white border-white scale-110" : "hover:bg-white/10"
              )}
            >
              {emoji}
            </button>
          ))}
        </div>

        {rating && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <p className="text-xs font-black text-white/40 uppercase tracking-widest">Tag your fellow vibers</p>
            <div className="flex -space-x-3 justify-center mb-4">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://picsum.photos/seed/roul${i}/100/100`} className="w-12 h-12 rounded-full border-2 border-zinc-950" alt="" />
              ))}
            </div>
            <button 
              onClick={onClose}
              className="w-full py-4 bg-white text-zinc-950 rounded-2xl font-black text-lg"
            >
              Finish & Earn Points
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default function VibeRouletteScreen() {
  const [isOptedIn, setIsOptedIn] = useState(false);
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const [showInvite, setShowInvite] = useState(false);
  const [isMatched, setIsMatched] = useState(false);
  const [showPostRoulette, setShowPostRoulette] = useState(false);
  const [timeLeft, setTimeLeft] = useState('4h 12m 00s');

  useEffect(() => {
    if (!isMatched) return;
    
    const timer = setInterval(() => {
      // Simple mock countdown logic
      const now = new Date();
      const target = new Date();
      target.setHours(19, 30, 0); // 7:30 PM
      
      const diff = target.getTime() - now.getTime();
      if (diff <= 0) {
        setTimeLeft('0h 0m 00s');
        return;
      }
      
      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft(`${h}h ${m}m ${s}s`);
    }, 1000);

    return () => clearInterval(timer);
  }, [isMatched]);

  const toggleTime = (time: string) => {
    setSelectedTimes(prev => 
      prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 pb-32">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-zinc-950/50 backdrop-blur-xl border-b border-white/5 px-6 py-6 flex items-center justify-between">
        <h1 className="text-3xl font-black tracking-tight">Roulette</h1>
        <button 
          onClick={() => setShowInvite(true)}
          className="p-2 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full relative"
        >
          <Bell className="w-5 h-5 text-white/70" />
          <div className="absolute top-1 right-1 w-2 h-2 bg-purple-500 rounded-full animate-ping" />
        </button>
      </div>

      <div className="p-6 space-y-8">
        {/* Hero Card */}
        <div className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 blur-[80px] -mr-12 -mt-12 group-hover:bg-purple-500/20 transition-all duration-700" />
          <div className="relative z-10 space-y-6">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-[24px] flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-purple-400" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-black tracking-tight">Vibe Roulette</h2>
              <p className="text-sm text-white/60 leading-relaxed max-w-[240px]">
                4-6 reliable strangers. Mixed energies. Pure serendipity. Same city.
              </p>
            </div>
          </div>
        </div>

        {/* Opt-In Section */}
        <div className="glass-card p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="font-black text-lg">Roulette Mode</h3>
              <p className="text-xs text-white/40">Notify me of opportunities</p>
            </div>
            <button 
              onClick={() => setIsOptedIn(!isOptedIn)}
              className={cn(
                "w-14 h-8 rounded-full p-1 transition-all duration-300",
                isOptedIn ? "bg-purple-500" : "bg-white/10"
              )}
            >
              <motion.div 
                animate={{ x: isOptedIn ? 24 : 0 }}
                className="w-6 h-6 bg-white rounded-full shadow-lg"
              />
            </button>
          </div>

          <AnimatePresence>
            {isOptedIn && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden space-y-4"
              >
                <div className="pt-4 border-t border-white/5">
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-4">Your Availability</p>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABILITY_OPTIONS.map(opt => (
                      <button 
                        key={opt}
                        onClick={() => toggleTime(opt)}
                        className={cn(
                          "px-4 py-2 rounded-xl text-xs font-bold border transition-all",
                          selectedTimes.includes(opt) 
                            ? "bg-white text-zinc-950 border-white" 
                            : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10"
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Upcoming Roulette Card */}
        {isMatched && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="relative group"
          >
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-[40px] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            
            <div className="relative bg-gradient-to-br from-purple-600 to-indigo-600 rounded-[40px] p-8 space-y-6 shadow-2xl">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Match Confirmed</p>
                  </div>
                  <h3 className="text-3xl font-black tracking-tight">Tonight @ 7:30 PM</h3>
                </div>
                <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-white/70" />
                    <span className="text-xs font-black font-mono">{timeLeft}</span>
                  </div>
                </div>
              </div>
              
              <div className="glass-tile bg-white/10 border-white/10 p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                  <Coffee className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-black text-lg">Cosmic Coffee</p>
                  <p className="text-xs font-bold text-white/50">South Congress • 5 Vibers</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowPostRoulette(true)}
                  className="flex-1 py-4 bg-white text-zinc-950 rounded-2xl font-black text-sm active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  View Details <ChevronRight className="w-4 h-4" />
                </button>
                <button className="p-4 bg-white/10 border border-white/10 rounded-2xl active:scale-95 transition-all">
                  <MapPin className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Past Roulettes */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-2">
            <h3 className="text-xs font-black text-white/40 uppercase tracking-widest">Past Roulettes</h3>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-white/30">Vibe Explorer</span>
              <div className="w-12 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="w-2/3 h-full bg-purple-500" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {PAST_ROULETTES.map(roulette => (
              <div key={roulette.id} className="glass-tile p-5 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-2xl flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white/40" />
                  </div>
                  <div>
                    <h4 className="font-black text-sm">{roulette.venue}</h4>
                    <p className="text-[10px] font-bold text-white/30">{roulette.date} • {roulette.vibe}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={cn("w-3 h-3", i < roulette.rating ? "text-yellow-500 fill-yellow-500" : "text-white/10")} 
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showInvite && (
          <RouletteInvitation 
            isOpen={showInvite} 
            onAccept={() => {
              setShowInvite(false);
              setIsMatched(true);
            }} 
            onSkip={() => setShowInvite(false)} 
          />
        )}
        {showPostRoulette && (
          <PostRouletteScreen 
            isOpen={showPostRoulette} 
            onClose={() => {
              setShowPostRoulette(false);
              setIsMatched(false);
            }} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
