import React from 'react';
import { cn } from '@/src/lib/utils';

export type Tab = 'home' | 'map' | 'squads' | 'roulette' | 'passport';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-zinc-950/80 backdrop-blur-2xl border-t border-white/5 px-6 py-6 flex items-center justify-between z-[60]">
      <button onClick={() => onTabChange('home')} className={cn("flex flex-col items-center gap-1 transition-all", activeTab === 'home' ? "text-white scale-110" : "text-white/40")}>
        <div className="w-6 h-6 flex items-center justify-center">🏠</div>
        <span className="text-[10px] font-black uppercase tracking-widest">Home</span>
      </button>
      <button onClick={() => onTabChange('map')} className={cn("flex flex-col items-center gap-1 transition-all", activeTab === 'map' ? "text-white scale-110" : "text-white/40")}>
        <div className="w-6 h-6 flex items-center justify-center">🗺️</div>
        <span className="text-[10px] font-black uppercase tracking-widest">Map</span>
      </button>
      <button onClick={() => onTabChange('squads')} className={cn("flex flex-col items-center gap-1 transition-all", activeTab === 'squads' ? "text-white scale-110" : "text-white/40")}>
        <div className="w-6 h-6 flex items-center justify-center relative">
          💬
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-zinc-950" />
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest">Squads</span>
      </button>
      <button onClick={() => onTabChange('roulette')} className={cn("flex flex-col items-center gap-1 transition-all", activeTab === 'roulette' ? "text-white scale-110" : "text-white/40")}>
        <div className="w-6 h-6 flex items-center justify-center relative">
          🎲
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-purple-500 rounded-full border border-zinc-950 animate-pulse" />
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest">Roulette</span>
      </button>
      <button onClick={() => onTabChange('passport')} className={cn("flex flex-col items-center gap-1 transition-all", activeTab === 'passport' ? "text-white scale-110" : "text-white/40")}>
        <div className="w-6 h-6 flex items-center justify-center">👤</div>
        <span className="text-[10px] font-black uppercase tracking-widest">Passport</span>
      </button>
    </div>
  );
};
