import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  X, 
  Users, 
  Gift, 
  Wine, 
  QrCode, 
  MapPin, 
  Sparkles,
  Zap,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

// --- Types ---

interface Venue {
  name: string;
  logo: string;
  isPartner?: boolean;
}

// --- Components ---

export const CheckInModal = ({ 
  isOpen, 
  onClose, 
  venue,
  onConfirm 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  venue: Venue;
  onConfirm: () => void;
}) => {
  const [selectedSquad, setSelectedSquad] = useState<string | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);

  const squads = ["Weekend Explorers", "Deep Thinkers", "Austin Crew"];

  const handleConfirm = () => {
    setIsConfirming(true);
    // Simulate API call
    setTimeout(() => {
      onConfirm();
      setIsConfirming(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-end justify-center bg-black/60 backdrop-blur-md px-0"
    >
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="glass-card w-full max-w-md rounded-t-[40px] p-8 pb-12 space-y-8 border-x-0 border-b-0"
      >
        <div className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-2" />
        
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-3xl flex items-center justify-center overflow-hidden">
            <img src={venue.logo} className="w-full h-full object-cover" alt="" />
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-black tracking-tight">You're at {venue.name}!</h3>
            <p className="text-white/40 font-bold text-sm">Confirm your check-in to earn points.</p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[10px] font-black text-white/40 uppercase tracking-widest px-2">Tag Squad (Optional)</p>
          <div className="flex flex-wrap gap-2">
            {squads.map(squad => (
              <button 
                key={squad}
                onClick={() => setSelectedSquad(selectedSquad === squad ? null : squad)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2",
                  selectedSquad === squad 
                    ? "bg-white text-zinc-950 border-white" 
                    : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10"
                )}
              >
                <Users className="w-3 h-3" />
                {squad}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={onClose}
            className="flex-1 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-white/40"
          >
            Cancel
          </button>
          <button 
            onClick={handleConfirm}
            disabled={isConfirming}
            className="flex-[2] py-4 bg-white text-zinc-950 rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all disabled:opacity-50"
          >
            {isConfirming ? (
              <div className="w-5 h-5 border-2 border-zinc-950/20 border-t-zinc-950 rounded-full animate-spin" />
            ) : (
              <>
                <Check className="w-5 h-5" /> Confirm Check-In
              </>
            )}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const VibeBoostModal = ({ 
  isOpen, 
  onClose, 
  venue 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  venue: Venue;
}) => {
  const [isRedeemed, setIsRedeemed] = useState(false);

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[210] flex items-center justify-center bg-black/80 backdrop-blur-2xl px-6"
    >
      <motion.div 
        initial={{ scale: 0.8, rotate: -5 }}
        animate={{ scale: 1, rotate: 0 }}
        className="glass-card w-full max-w-sm p-8 space-y-8 relative overflow-hidden border-2 border-purple-500/30"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/20 blur-[60px] -mr-24 -mt-24 animate-pulse" />
        
        <div className="text-center space-y-6 relative z-10">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-[40px] flex items-center justify-center mx-auto shadow-2xl shadow-purple-500/40 animate-bounce-subtle">
            <Gift className="w-12 h-12 text-white" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 text-purple-400 font-black text-xs uppercase tracking-[4px]">
              <Zap className="w-3 h-3 fill-purple-400" /> Vibe Boost
            </div>
            <h3 className="text-3xl font-black tracking-tight">Welcome!</h3>
            <p className="text-white/70 font-medium leading-relaxed">
              The house is buying your first drink. 🍸 Show this screen to the bartender.
            </p>
          </div>
        </div>

        <div className="glass-tile p-6 flex flex-col items-center gap-4 border-dashed border-2 border-white/10">
          {isRedeemed ? (
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-4"
            >
              <QrCode className="w-32 h-32 text-white" />
              <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Code: VIBE-42-AUSTIN</p>
            </motion.div>
          ) : (
            <div className="w-32 h-32 bg-white/5 rounded-2xl flex items-center justify-center">
              <Wine className="w-12 h-12 text-white/20" />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3">
          {!isRedeemed ? (
            <button 
              onClick={() => setIsRedeemed(true)}
              className="w-full py-4 bg-white text-zinc-950 rounded-2xl font-black text-lg shadow-xl active:scale-95 transition-all"
            >
              Redeem Now
            </button>
          ) : (
            <button 
              onClick={onClose}
              className="w-full py-4 bg-white text-zinc-950 rounded-2xl font-black text-lg shadow-xl active:scale-95 transition-all"
            >
              Done
            </button>
          )}
          <button 
            onClick={onClose}
            className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-white/40"
          >
            Dismiss
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- Staff View Concept (Miniature) ---

export const VenueDeckConcept = () => {
  return (
    <div className="glass-card p-6 space-y-6 border-l-4 border-l-purple-500">
      <div className="flex justify-between items-center">
        <h3 className="text-xs font-black text-white/40 uppercase tracking-widest">Venue Deck (Staff Concept)</h3>
        <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded-full text-[10px] font-black">LIVE</span>
      </div>
      
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="aspect-square glass-tile flex flex-col items-center justify-center gap-1 p-2">
            <span className="text-[10px] font-bold text-white/30">T{i}</span>
            <div className="flex -space-x-1">
              {[...Array(Math.floor(Math.random() * 3) + 1)].map((_, j) => (
                <div key={j} className="w-4 h-4 rounded-full bg-purple-500 border border-zinc-950" />
              ))}
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-3 bg-purple-500 text-white rounded-xl font-black text-xs flex items-center justify-center gap-2">
        <Zap className="w-3 h-3 fill-white" /> Send Table Boost
      </button>
    </div>
  );
};
