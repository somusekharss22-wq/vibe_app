import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  ChevronLeft, 
  MoreVertical, 
  Send, 
  Camera, 
  ClipboardList, 
  Smile, 
  Mic,
  MapPin,
  Music,
  CheckSquare,
  Sparkles,
  X,
  Phone,
  Video
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

// --- Mock Data ---

const SQUADS = [
  {
    id: 1,
    name: 'The Eastside Crew',
    type: 'core',
    avatar: 'https://picsum.photos/seed/crew1/100/100',
    lastMessage: { sender: 'Sarah', text: 'Who is down for pizza tonight?', time: '2m ago' },
    unread: 2,
    vibe: 'playful'
  },
  {
    id: 2,
    name: 'Silent Book Club',
    type: 'event',
    avatar: 'https://picsum.photos/seed/book/100/100',
    lastMessage: { sender: 'Marcus', text: 'I just finished the chapter!', time: '1h ago' },
    unread: 0,
    vibe: 'chill',
    status: 'active'
  },
  {
    id: 3,
    name: 'Sunset Yoga Flow',
    type: 'event',
    avatar: 'https://picsum.photos/seed/yoga/100/100',
    lastMessage: { sender: 'Maya', text: 'See you all at the park!', time: '3h ago' },
    unread: 0,
    vibe: 'chill',
    status: 'archived'
  }
];

const INITIAL_MESSAGES = [
  { id: 1, sender: 'Sarah', text: 'Hey everyone! 👋', time: '10:00 AM', isMe: false },
  { id: 2, sender: 'Me', text: 'Yo! What is the vibe for today?', time: '10:05 AM', isMe: true },
  { id: 3, sender: 'Marcus', text: 'Feeling like a chill afternoon at Radio Coffee.', time: '10:10 AM', isMe: false },
];

const VIBE_REACTIONS = [
  { emoji: '🤣', label: 'Playful' },
  { emoji: '💡', label: 'Insightful' },
  { emoji: '🤝', label: 'Inclusive' },
  { emoji: '🔥', label: 'Hype' },
  { emoji: '✨', label: 'Magical' }
];

// --- Components ---

const ChatScreen = ({ squad, onBack }: { squad: any; onBack: () => void }) => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [showPlanSheet, setShowPlanSheet] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [reactionsFor, setReactionsFor] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    const newMsg = {
      id: Date.now(),
      sender: 'Me',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    setMessages([...messages, newMsg]);
    setInputText('');

    // AI Bot Trigger
    if (inputText.startsWith('/vibe')) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          sender: 'Vibe Bot',
          text: 'Based on your group DNA, I suggest an icebreaker: "What is the most unhinged thing you have seen in Austin this week?"',
          time: 'Just now',
          isMe: false,
          isBot: true
        }]);
      }, 1000);
    }
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[70] bg-zinc-950 flex flex-col"
    >
      {/* Nav Bar */}
      <div className="bg-zinc-950/50 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-white/5 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3">
            <img src={squad.avatar} className="w-10 h-10 rounded-full border border-white/20" alt="" />
            <div>
              <h2 className="font-black text-sm">{squad.name}</h2>
              <div className="flex items-center gap-1.5">
                <div className={cn("w-1.5 h-1.5 rounded-full", squad.vibe === 'playful' ? "bg-orange-500" : "bg-blue-500")} />
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{squad.vibe} energy</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white/5 rounded-full"><Phone className="w-5 h-5 text-white/70" /></button>
          <button className="p-2 hover:bg-white/5 rounded-full"><Video className="w-5 h-5 text-white/70" /></button>
        </div>
      </div>

      {/* Shared Ephemeral Album */}
      <div className="bg-white/10 backdrop-blur-[25px] border-b border-white/20 p-3 flex gap-3 overflow-x-auto hide-scrollbar">
        {[1, 2, 3].map(i => (
          <div key={i} className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-white/20 relative group">
            <img src={`https://picsum.photos/seed/album${i}/100/100`} className="w-full h-full object-cover" alt="" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <span className="text-[8px] font-bold text-white">6d left</span>
            </div>
          </div>
        ))}
        <button 
          onClick={() => setShowCamera(true)}
          className="w-16 h-16 rounded-xl border border-dashed border-white/20 flex flex-col items-center justify-center gap-1 hover:bg-white/10 backdrop-blur-[25px] transition-colors"
        >
          <Camera className="w-5 h-5 text-white/40" />
          <span className="text-[8px] font-bold text-white/40">Add</span>
        </button>
      </div>

      {/* Message List */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 hide-scrollbar">
        {messages.map((msg: any) => (
          <div key={msg.id} className={cn("flex flex-col", msg.isMe ? "items-end" : "items-start")}>
            {!msg.isMe && <span className="text-[10px] font-bold text-white/30 mb-1 ml-2">{msg.sender}</span>}
            <motion.div 
              onContextMenu={(e) => {
                e.preventDefault();
                setReactionsFor(msg.id);
              }}
              className={cn(
                "max-w-[80%] p-4 rounded-3xl relative",
                msg.isMe ? "bg-white text-zinc-950 rounded-tr-none" : msg.isBot ? "bg-purple-500/20 border border-purple-500/30 text-white rounded-tl-none" : "bg-white/10 backdrop-blur-[25px] border border-white/20 text-white rounded-tl-none"
              )}
            >
              {msg.isBot && <Sparkles className="w-3 h-3 text-purple-400 absolute -top-1.5 -left-1.5" />}
              <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
              <span className={cn("text-[8px] font-bold mt-2 block opacity-40", msg.isMe ? "text-zinc-950" : "text-white")}>{msg.time}</span>
              
              {/* Reaction Tray */}
              <AnimatePresence>
                {reactionsFor === msg.id && (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.8, opacity: 0, y: 10 }}
                    className="absolute -top-12 left-0 bg-zinc-900 border border-white/10 rounded-full p-1 flex gap-1 shadow-2xl z-50"
                  >
                    {VIBE_REACTIONS.map(r => (
                      <button 
                        key={r.emoji} 
                        onClick={() => setReactionsFor(null)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full text-lg"
                      >
                        {r.emoji}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div className="p-6 bg-zinc-950 border-t border-white/5">
        <div className="flex items-center gap-3">
          <button onClick={() => setShowPlanSheet(true)} className="p-3 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full hover:bg-white/20 transition-colors">
            <ClipboardList className="w-5 h-5 text-white/70" />
          </button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Message..." 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full py-3.5 pl-5 pr-12 focus:border-white focus:outline-none text-sm font-medium"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2">
              <Smile className="w-5 h-5 text-white/30" />
            </button>
          </div>
          <button 
            onClick={handleSend}
            className={cn(
              "p-3 rounded-full transition-all",
              inputText.trim() ? "bg-white text-zinc-950 scale-110" : "bg-white/10 backdrop-blur-[25px] border border-white/20 text-white/30"
            )}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Plan Together Sheet */}
      <AnimatePresence>
        {showPlanSheet && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-end justify-center px-4 pb-8"
          >
            <motion.div 
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              className="glass-card w-full max-w-md p-8 relative"
            >
              <button onClick={() => setShowPlanSheet(false)} className="absolute top-6 right-6 p-2 bg-white/5 rounded-full border border-white/10">
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-2xl font-black mb-8">Plan Together</h3>
              <div className="grid grid-cols-3 gap-4">
                <button className="flex flex-col items-center gap-3 p-4 glass-tile rounded-3xl">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-2xl flex items-center justify-center">
                    <CheckSquare className="w-6 h-6 text-orange-500" />
                  </div>
                  <span className="text-xs font-bold">Poll</span>
                </button>
                <button className="flex flex-col items-center gap-3 p-4 glass-tile rounded-3xl">
                  <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center">
                    <Music className="w-6 h-6 text-green-500" />
                  </div>
                  <span className="text-xs font-bold">Playlist</span>
                </button>
                <button className="flex flex-col items-center gap-3 p-4 glass-tile rounded-3xl">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                    <ClipboardList className="w-6 h-6 text-blue-500" />
                  </div>
                  <span className="text-xs font-bold">Checklist</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unhinged Camera Overlay */}
      <AnimatePresence>
        {showCamera && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[90] bg-black flex flex-col items-center justify-between p-10"
          >
            <div className="w-full flex justify-between">
              <button onClick={() => setShowCamera(false)} className="p-3 bg-white/10 rounded-full"><X className="w-6 h-6" /></button>
              <button className="p-3 bg-white/10 rounded-full"><Sparkles className="w-6 h-6" /></button>
            </div>
            <div className="text-center">
              <p className="text-white/40 font-black uppercase tracking-widest text-xs mb-2">Unhinged Camera</p>
              <p className="text-white/20 text-[10px] font-bold">Auto-deletes in 7 days. No record.</p>
            </div>
            <div className="w-full flex items-center justify-center gap-12">
              <div className="w-12 h-12 rounded-full border border-white/20" />
              <button className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-full scale-90 active:scale-75 transition-transform" />
              </button>
              <div className="w-12 h-12 rounded-full border border-white/20" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function SquadsScreen() {
  const [selectedSquad, setSelectedSquad] = useState<any>(null);

  return (
    <div className="min-h-screen bg-zinc-950 pb-32">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-zinc-950/50 backdrop-blur-xl border-b border-white/5 px-6 py-6 flex items-center justify-between">
        <h1 className="text-3xl font-black tracking-tight">Squads</h1>
        <div className="flex items-center gap-3">
          <button className="p-2 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full"><Search className="w-5 h-5 text-white/70" /></button>
          <button className="p-2 bg-white text-zinc-950 rounded-full"><Plus className="w-5 h-5" /></button>
        </div>
      </div>

      {/* Squad List */}
      <div className="p-6 space-y-2">
        {SQUADS.map((squad) => (
          <button 
            key={squad.id}
            onClick={() => setSelectedSquad(squad)}
            className="w-full glass-tile p-5 flex items-center gap-4 group active:scale-[0.98] transition-all"
          >
            <div className="relative">
              <img src={squad.avatar} className="w-14 h-14 rounded-2xl border border-white/10 object-cover" alt="" />
              <div className={cn(
                "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-zinc-950",
                squad.vibe === 'playful' ? "bg-orange-500" : "bg-blue-500"
              )} />
            </div>

            <div className="flex-1 text-left">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-black text-sm flex items-center gap-2">
                  {squad.name}
                  {squad.type === 'event' && (
                    <span className={cn(
                      "text-[8px] font-black uppercase px-1.5 py-0.5 rounded",
                      squad.status === 'active' ? "bg-green-500/20 text-green-500" : "bg-white/10 text-white/40"
                    )}>
                      {squad.status}
                    </span>
                  )}
                </h3>
                <span className="text-[10px] font-bold text-white/20">{squad.lastMessage.time}</span>
              </div>
              <p className="text-xs text-white/40 line-clamp-1">
                <span className="font-bold text-white/60">{squad.lastMessage.sender}:</span> {squad.lastMessage.text}
              </p>
            </div>

            {squad.unread > 0 && (
              <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-[10px] font-black text-white">{squad.unread}</span>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Chat Screen Overlay */}
      <AnimatePresence>
        {selectedSquad && (
          <ChatScreen squad={selectedSquad} onBack={() => setSelectedSquad(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
