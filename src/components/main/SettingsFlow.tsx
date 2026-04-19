import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  User, 
  Users,
  Shield, 
  Bell, 
  Heart, 
  MapPin, 
  Zap, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  Search,
  Lock,
  Camera,
  Ticket,
  Star,
  Check,
  Smartphone,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

// --- Settings Main Screen ---

interface SettingsScreenProps {
  onBack: () => void;
  onVibePlusClick: () => void;
}

export const SettingsScreen = ({ onBack, onVibePlusClick }: SettingsScreenProps) => {
  const [notifications, setNotifications] = useState({
    dailyVibe: true,
    flashBeacons: true,
    squadMessages: true,
    trustUpdates: false,
    rouletteInvites: true,
  });

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const SettingSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="space-y-4">
      <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[2px] px-2">{title}</h3>
      <div className="glass-card overflow-hidden divide-y divide-white/5">
        {children}
      </div>
    </div>
  );

  const SettingItem = ({ icon: Icon, label, value, onClick, color = "text-white/70" }: any) => (
    <button 
      onClick={onClick}
      className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-colors active:bg-white/10"
    >
      <div className="flex items-center gap-4">
        <div className={cn("p-2 bg-white/5 rounded-xl", color)}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="font-bold text-sm">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-xs font-bold text-white/30">{value}</span>}
        <ChevronRight className="w-4 h-4 text-white/20" />
      </div>
    </button>
  );

  const ToggleItem = ({ icon: Icon, label, isActive, onToggle }: any) => (
    <div className="w-full p-5 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="p-2 bg-white/5 rounded-xl text-white/70">
          <Icon className="w-5 h-5" />
        </div>
        <span className="font-bold text-sm">{label}</span>
      </div>
      <button 
        onClick={onToggle}
        className={cn(
          "w-12 h-6 rounded-full transition-all relative",
          isActive ? "bg-purple-600" : "bg-white/10"
        )}
      >
        <motion.div 
          animate={{ x: isActive ? 24 : 4 }}
          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg"
        />
      </button>
    </div>
  );

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[150] bg-zinc-950 overflow-y-auto hide-scrollbar pb-32"
    >
      <div className="sticky top-0 z-50 p-6 flex items-center gap-4 bg-zinc-950/80 backdrop-blur-xl border-b border-white/5">
        <button onClick={onBack} className="p-3 bg-white/10 rounded-full">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-black">Settings</h2>
      </div>

      <div className="p-6 space-y-10">
        <SettingSection title="Account">
          <SettingItem icon={User} label="Profile Info" value="Saicharan" />
          <SettingItem icon={Bell} label="Email" value="dev...7@gmail.com" />
          <SettingItem icon={Smartphone} label="Phone" value="+1 (512) ••• ••89" />
          <SettingItem icon={Lock} label="Change Password" />
        </SettingSection>

        <SettingSection title="Privacy & Trust">
          <SettingItem icon={Shield} label="Trust Chain Visibility" value="Squad Only" />
          <SettingItem icon={Users} label="Manage Contact Syncing" />
          <SettingItem icon={AlertCircle} label="Blocked Users" value="0" />
          <SettingItem icon={Zap} label="Download My Data" />
        </SettingSection>

        <SettingSection title="Notifications">
          <ToggleItem 
            icon={Heart} 
            label="Daily Vibe Check" 
            isActive={notifications.dailyVibe} 
            onToggle={() => toggleNotification('dailyVibe')} 
          />
          <ToggleItem 
            icon={Zap} 
            label="Flash Beacons" 
            isActive={notifications.flashBeacons} 
            onToggle={() => toggleNotification('flashBeacons')} 
          />
          <ToggleItem 
            icon={Bell} 
            label="Squad Messages" 
            isActive={notifications.squadMessages} 
            onToggle={() => toggleNotification('squadMessages')} 
          />
          <ToggleItem 
            icon={Shield} 
            label="Trust Updates" 
            isActive={notifications.trustUpdates} 
            onToggle={() => toggleNotification('trustUpdates')} 
          />
          <ToggleItem 
            icon={Star} 
            label="Roulette Invites" 
            isActive={notifications.rouletteInvites} 
            onToggle={() => toggleNotification('rouletteInvites')} 
          />
        </SettingSection>

        <SettingSection title="Safety Toolkit">
          <SettingItem icon={Heart} label="Emergency Contact" value="Add Contact" />
          <ToggleItem icon={MapPin} label="Share Live Location" isActive={false} onToggle={() => {}} />
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl mt-2">
            <button className="w-full py-3 bg-red-600 rounded-xl font-black text-sm shadow-lg shadow-red-600/20 active:scale-95 transition-all">
              ONE-TAP EMERGENCY ALERT
            </button>
          </div>
        </SettingSection>

        <SettingSection title="Vibe+ Membership">
          <button 
            onClick={onVibePlusClick}
            className="w-full p-5 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl text-white shadow-lg shadow-purple-500/20">
                <Star className="w-5 h-5 fill-white" />
              </div>
              <div className="text-left">
                <span className="block font-black text-sm text-white">Vibe+ Membership</span>
                <span className="block text-[10px] font-bold text-purple-400 uppercase tracking-wider">Unlock Premium Features</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-purple-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </SettingSection>

        <SettingSection title="Support">
          <SettingItem icon={HelpCircle} label="FAQ" />
          <SettingItem icon={Shield} label="Contact Moderation" />
          <SettingItem icon={AlertCircle} label="Report a Problem" />
        </SettingSection>

        <button className="w-full p-6 glass-card flex items-center justify-center gap-3 text-red-500 font-black active:scale-95 transition-all">
          <LogOut className="w-5 h-5" /> Log Out
        </button>

        <div className="text-center space-y-1 pb-10">
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Vibe Version 2.4.0 (Build 102)</p>
          <p className="text-[10px] font-bold text-white/10">Made with ❤️ in Austin, TX</p>
        </div>
      </div>
    </motion.div>
  );
};

// --- Vibe+ Upsell Screen ---

export const VibePlusUpsell = ({ onBack }: { onBack: () => void }) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>('annual');

  const benefits = [
    { icon: Search, title: "Advanced Map Filters", desc: "Save custom filters for your perfect night." },
    { icon: Lock, title: "Private Squads", desc: "Create hidden, invite-only groups." },
    { icon: Camera, title: "Extended Memory Lock", desc: "Unlimited photo storage for your moments." },
    { icon: Ticket, title: "Priority Waitlist", desc: "Always top 10% for exclusive events." },
    { icon: Star, title: "Exclusive Vibe+ Badge", desc: "Stand out with a premium profile badge." },
  ];

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      className="fixed inset-0 z-[200] bg-zinc-950 overflow-y-auto hide-scrollbar"
    >
      {/* Hero Background */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-purple-600/30 via-indigo-600/10 to-transparent pointer-events-none" />
      
      <div className="relative z-10 p-6">
        <button onClick={onBack} className="p-3 bg-white/10 backdrop-blur-xl rounded-full border border-white/20">
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="mt-12 text-center space-y-4">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block p-4 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-[32px] shadow-2xl shadow-purple-500/40 mb-4"
          >
            <Star className="w-12 h-12 text-white fill-white" />
          </motion.div>
          <h2 className="text-5xl font-black tracking-tighter bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
            Unlock the Full Vibe.
          </h2>
          <p className="text-white/60 font-bold max-w-xs mx-auto">
            Elevate your social experience with premium features and exclusive access.
          </p>
        </div>

        <div className="mt-16 space-y-8">
          {benefits.map((benefit, i) => (
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              key={benefit.title} 
              className="flex gap-5"
            >
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/10">
                <benefit.icon className="w-6 h-6 text-purple-400" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-lg">{benefit.title}</h4>
                <p className="text-sm text-white/40 leading-relaxed">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setSelectedPlan('monthly')}
              className={cn(
                "p-6 rounded-[32px] border-2 transition-all text-left relative overflow-hidden",
                selectedPlan === 'monthly' ? "border-purple-500 bg-purple-500/10" : "border-white/10 bg-white/5"
              )}
            >
              <span className="block text-xs font-black text-white/40 uppercase mb-2">Monthly</span>
              <span className="text-2xl font-black">$4.99</span>
              <span className="text-xs font-bold text-white/40">/mo</span>
            </button>

            <button 
              onClick={() => setSelectedPlan('annual')}
              className={cn(
                "p-6 rounded-[32px] border-2 transition-all text-left relative overflow-hidden",
                selectedPlan === 'annual' ? "border-purple-500 bg-purple-500/10" : "border-white/10 bg-white/5"
              )}
            >
              <div className="absolute top-3 right-3 bg-purple-500 text-[8px] font-black text-white px-2 py-1 rounded-full uppercase tracking-tighter">
                Save 16%
              </div>
              <span className="block text-xs font-black text-white/40 uppercase mb-2">Annual</span>
              <span className="text-2xl font-black">$49.99</span>
              <span className="text-xs font-bold text-white/40">/yr</span>
            </button>
          </div>

          <button className="w-full py-5 bg-white text-zinc-950 rounded-[32px] font-black text-xl shadow-2xl shadow-white/10 active:scale-95 transition-all">
            Subscribe Now
          </button>

          <button className="w-full text-xs font-bold text-white/30 hover:text-white transition-colors">
            Restore Purchases
          </button>
        </div>

        <div className="mt-12 text-center pb-12">
          <p className="text-[10px] text-white/20 leading-relaxed px-8">
            Subscription automatically renews unless turned off in Account Settings at least 24 hours before the end of the current period.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
