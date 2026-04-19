import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  MessageSquare, 
  ShieldCheck, 
  Zap, 
  Users, 
  ChevronRight, 
  Heart,
  Share2,
  MoreHorizontal,
  Sparkles
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { UserProfile } from '@/src/constants/mockData';

interface UserDetailViewProps {
  user: UserProfile;
  onClose: () => void;
  onAction: (actionId: string, userId: string) => void;
}

const containerVariants = {
  hidden: { y: '100%', opacity: 0 },
  visible: { 
    y: 0, 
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
    y: '100%', 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export const UserDetailView = ({ user, onClose, onAction }: UserDetailViewProps) => {
  const [isEndorsed, setIsEndorsed] = useState(false);

  const handleEndorse = () => {
    setIsEndorsed(true);
    onAction('trust', user.id);
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[200] bg-zinc-950 overflow-y-auto hide-scrollbar"
    >
      {/* Header Image */}
      <motion.div variants={itemVariants} className="relative h-[40vh] w-full">
        <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-zinc-950" />
        
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center">
          <button onClick={onClose} className="p-3 bg-black/20 backdrop-blur-xl rounded-full border border-white/10">
            <X className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            <button className="p-3 bg-black/20 backdrop-blur-xl rounded-full border border-white/10">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-3 bg-black/20 backdrop-blur-xl rounded-full border border-white/10">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-4xl font-black tracking-tighter">{user.name}</h2>
                {user.tier === 'Platinum' && <Sparkles className="w-6 h-6 text-purple-400" />}
              </div>
              <p className="text-sm font-black text-purple-400 uppercase tracking-widest">{user.vibeName}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-2xl text-center">
              <p className="text-[10px] font-black text-white/40 uppercase">Match</p>
              <p className="text-xl font-black text-green-500">{user.matchPercentage}%</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="p-6 space-y-8 pb-40">
        {/* Quick Stats */}
        <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4">
          <div className="glass-card p-4 text-center">
            <p className="text-[10px] font-black text-white/30 uppercase mb-1">Tier</p>
            <p className="font-bold text-sm">{user.tier}</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-[10px] font-black text-white/30 uppercase mb-1">Mutuals</p>
            <p className="font-bold text-sm">{user.mutualConnections}</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-[10px] font-black text-white/30 uppercase mb-1">Streak</p>
            <p className="font-bold text-sm">12 Days</p>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.section variants={itemVariants} className="space-y-3">
          <h3 className="text-[10px] font-black text-white/30 uppercase tracking-widest px-1">About</h3>
          <p className="text-white/70 leading-relaxed font-medium">{user.bio}</p>
          <div className="flex items-center gap-2 text-xs font-bold text-white/40 bg-white/5 p-3 rounded-xl">
            <Zap className="w-4 h-4 text-orange-500" />
            {user.recentActivity}
          </div>
        </motion.section>

        {/* Vibe DNA */}
        <motion.section variants={itemVariants} className="space-y-4">
          <h3 className="text-[10px] font-black text-white/30 uppercase tracking-widest px-1">Vibe DNA</h3>
          <div className="flex flex-wrap gap-2">
            {user.tags.map(tag => (
              <div 
                key={tag.label}
                className={cn(
                  "glass-tile px-4 py-2 flex items-center gap-2 text-sm font-bold",
                  tag.isSpecial && "border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.1)]"
                )}
              >
                <span>{tag.icon}</span>
                <span>{tag.label}</span>
                <span className="text-[10px] opacity-30 ml-1">{tag.count}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Trust Network */}
        <motion.section variants={itemVariants} className="space-y-4">
          <h3 className="text-[10px] font-black text-white/30 uppercase tracking-widest px-1">Trust Network</h3>
          <div className="glass-card p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/mut${i}/100/100`} className="w-10 h-10 rounded-full border-2 border-zinc-950" alt="" />
                ))}
              </div>
              <p className="text-sm font-bold">Connected via Sarah & 11 others</p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/20" />
          </div>
        </motion.section>
      </div>

      {/* Action Bar */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5 }}
        className="fixed bottom-0 left-0 w-full p-6 bg-zinc-950/80 backdrop-blur-xl border-t border-white/5 flex gap-3 z-50"
      >
        <button 
          onClick={() => onAction('msg', user.id)}
          className="flex-1 py-4 bg-white text-zinc-950 rounded-2xl font-black text-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <MessageSquare className="w-5 h-5" /> Message
        </button>
        
        <button 
          onClick={handleEndorse}
          disabled={isEndorsed}
          className={cn(
            "p-4 rounded-2xl border transition-all active:scale-95",
            isEndorsed 
              ? "bg-blue-600/20 border-blue-600/50 text-blue-400" 
              : "bg-white/10 border-white/20 text-white hover:bg-white/20"
          )}
        >
          <ShieldCheck className={cn("w-6 h-6", isEndorsed && "fill-blue-400")} />
        </button>

        <button 
          onClick={() => onAction('invite', user.id)}
          className="p-4 bg-white/10 border border-white/20 rounded-2xl text-white hover:bg-white/20 active:scale-95 transition-all"
        >
          <Users className="w-6 h-6" />
        </button>
      </motion.div>
    </motion.div>
  );
};
