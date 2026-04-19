import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Share2, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  MessageSquare, 
  ChevronRight, 
  Clock, 
  Navigation,
  Check,
  X,
  Sparkles,
  Users
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

// --- Mock Data ---

const EVENT_IMAGES = [
  'https://picsum.photos/seed/event1/800/600',
  'https://picsum.photos/seed/event2/800/600',
  'https://picsum.photos/seed/event3/800/600'
];

const ATTENDEES = [
  { id: 1, name: 'Sarah', avatar: 'https://picsum.photos/seed/sarah/100/100', match: 92, badge: 'gold', tags: ['Playful', 'Inclusive'] },
  { id: 2, name: 'Marcus', avatar: 'https://picsum.photos/seed/marcus/100/100', match: 88, badge: 'silver', tags: ['Deep Convo', 'Chill'] },
  { id: 3, name: 'Elena', avatar: 'https://picsum.photos/seed/elena/100/100', match: 95, badge: 'gold', tags: ['Insightful', 'Inclusive'] },
  { id: 4, name: 'Leo', avatar: 'https://picsum.photos/seed/leo/100/100', match: 84, badge: 'bronze', tags: ['Wildcard'] },
  { id: 5, name: 'Maya', avatar: 'https://picsum.photos/seed/maya/100/100', match: 91, badge: 'gold', tags: ['Playful', 'Chill'] },
];

const LOBBY_MESSAGES = [
  { sender: 'Sarah', text: 'So excited for this! 📚' },
  { sender: 'Marcus', text: 'Bringing some snacks to share.' },
  { sender: 'Elena', text: 'Is anyone carpooling from East Austin?' },
];

// --- Components ---

const ImageCarousel = ({ images }: { images: string[] }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative w-full h-[45vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={images[index]}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Event"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, i) => (
          <div key={i} className={cn("h-1 rounded-full transition-all", i === index ? "w-6 bg-white" : "w-1.5 bg-white/30")} />
        ))}
      </div>
    </div>
  );
};

const HostCard = () => {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img src="https://picsum.photos/seed/host/100/100" className="w-14 h-14 rounded-full border-2 border-white/20" alt="Host" />
            <div className="absolute -bottom-1 -right-1 bg-yellow-500 rounded-full p-1 border-2 border-zinc-950">
              <ShieldCheck className="w-3 h-3 text-zinc-950" />
            </div>
          </div>
          <div>
            <h3 className="font-black text-lg">Maya Chen</h3>
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest">🛡️ Gold Integrity Host</p>
          </div>
        </div>
        <button className="p-3 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full hover:bg-white/20 transition-colors">
          <MessageSquare className="w-5 h-5 text-white/70" />
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto hide-scrollbar">
        {['Playful', 'Inclusive', 'Deep Convo', 'Chill'].map(tag => (
          <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full text-[10px] font-bold text-white/60 whitespace-nowrap">
            {tag}
          </span>
        ))}
      </div>

      <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-bold text-white/40">
        <Users className="w-4 h-4" />
        <span>🔗 You and Maya both know <span className="text-white/70">Sarah</span>.</span>
      </div>
    </div>
  );
};

const VibeCompatibility = () => {
  const [selectedAttendee, setSelectedAttendee] = useState<any>(null);

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 border-l-4 border-l-purple-500">
        <div className="flex items-center gap-3 mb-3">
          <Sparkles className="w-5 h-5 text-purple-400" />
          <h3 className="font-black text-lg">92% Group Vibe Match</h3>
        </div>
        <p className="text-sm text-white/60 leading-relaxed">
          This group values <span className="text-white font-bold">Deep Conversations</span> and <span className="text-white font-bold">Playful Energy</span>. You'll fit right in.
        </p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest px-2">Who's Vibe-ing?</h4>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar px-2">
          {ATTENDEES.map(a => (
            <button 
              key={a.id} 
              onClick={() => setSelectedAttendee(a)}
              className="relative flex-shrink-0 group"
            >
              <img src={a.avatar} className="w-16 h-16 rounded-2xl border-2 border-white/10 group-hover:border-white/40 transition-all" alt="" />
              <div className="absolute -bottom-1 -right-1 bg-green-500 text-[10px] font-black text-zinc-950 px-1.5 py-0.5 rounded-full border-2 border-zinc-950">
                {a.match}%
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Mini Profile Modal */}
      <AnimatePresence>
        {selectedAttendee && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="glass-card p-6 relative overflow-hidden"
          >
            <button onClick={() => setSelectedAttendee(null)} className="absolute top-4 right-4 p-1.5 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full">
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-4 mb-4">
              <img src={selectedAttendee.avatar} className="w-12 h-12 rounded-xl" alt="" />
              <div>
                <h5 className="font-bold">{selectedAttendee.name}</h5>
                <p className="text-[10px] font-black text-yellow-500 uppercase tracking-widest">{selectedAttendee.badge} Endorsed</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedAttendee.tags.map((t: string) => (
                <span key={t} className="px-2 py-0.5 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-md text-[10px] font-bold text-white/40">{t}</span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LobbySection = ({ isOpen }: { isOpen: boolean }) => {
  if (!isOpen) {
    return (
      <div className="glass-card p-8 text-center space-y-4">
        <div className="w-16 h-16 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full flex items-center justify-center mx-auto">
          <Clock className="w-8 h-8 text-white/20" />
        </div>
        <div>
          <h3 className="font-black text-xl mb-1">Lobby opens in 4 hours</h3>
          <p className="text-white/40 text-sm">Anticipation is half the fun.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-lg">The Lobby</h3>
          <button className="text-xs font-bold text-purple-400">Join Lobby Chat</button>
        </div>

        {/* Chat Preview */}
        <div className="space-y-3 bg-black/20 rounded-2xl p-4">
          {LOBBY_MESSAGES.map((msg, i) => (
            <div key={i} className="flex gap-2 text-xs">
              <span className="font-bold text-white/60">{msg.sender}:</span>
              <span className="text-white/40">{msg.text}</span>
            </div>
          ))}
        </div>

        {/* Pinned Message */}
        <div className="bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-2xl p-4 flex gap-3">
          <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Host's Note</p>
            <p className="text-xs italic text-white/70">"Don't forget to bring your favorite book! We'll have some snacks but feel free to bring more."</p>
          </div>
        </div>

        {/* Vibe Check Prompt */}
        <div className="bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-white/10 rounded-3xl p-6">
          <p className="font-bold text-sm mb-4">What's one thing you're bringing to the vibe tonight?</p>
          <div className="grid grid-cols-2 gap-2">
            {['Good stories', 'Open mind', 'Snacks', 'Chill energy'].map(opt => (
              <button key={opt} className="py-2.5 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-xl text-[10px] font-bold hover:bg-white hover:text-zinc-950 transition-all">
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function EventDetailsScreen({ event, onBack }: { event: any; onBack: () => void }) {
  const [isRSVPd, setIsRSVPd] = useState(false);

  return (
    <div className="fixed inset-0 z-[100] bg-zinc-950 overflow-y-auto hide-scrollbar pb-32">
      {/* Top Actions */}
      <div className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <button onClick={onBack} className="p-3 bg-zinc-950/50 backdrop-blur-xl border border-white/10 rounded-full">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button className="p-3 bg-zinc-950/50 backdrop-blur-xl border border-white/10 rounded-full">
          <Share2 className="w-6 h-6" />
        </button>
      </div>

      <ImageCarousel images={EVENT_IMAGES} />

      <main className="px-6 -mt-12 relative z-10 space-y-10">
        {/* Event Header */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-4 leading-tight">{event.name}</h1>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-xl flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white/70" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{event.date || 'Tomorrow 7:00 PM'}</p>
                    <button className="text-[10px] font-bold text-white/30 hover:text-white underline underline-offset-2">Add to Calendar</button>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white/70" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Radio Coffee & Beer</p>
                    <p className="text-[10px] font-bold text-white/30">4204 Menchaca Rd, Austin, TX</p>
                  </div>
                </div>
                <button className="p-2.5 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-xl">
                  <Navigation className="w-5 h-5 text-white/70" />
                </button>
              </div>
            </div>
          </div>

          <HostCard />
        </div>

        <VibeCompatibility />

        {/* Safety Signal Banner */}
        <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-xs font-bold text-green-500/80">
            🛡️ This event has multiple Safe Presence endorsed attendees.
          </p>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest px-2">About the Vibe</h3>
          <div className="glass-card p-6">
            <p className="text-sm text-white/60 leading-relaxed">
              Join us for a quiet evening of reading and connection. We'll start with 30 minutes of social time, followed by an hour of silent reading, and end with some optional book discussion. All genres welcome! 📚✨
            </p>
          </div>
        </div>

        <LobbySection isOpen={true} />
      </main>

      {/* RSVP Section (Sticky Bottom Bar) */}
      <div className="fixed bottom-0 left-0 w-full bg-zinc-950/80 backdrop-blur-2xl border-t border-white/5 px-8 py-6 flex items-center justify-between z-50">
        <div>
          <p className="text-lg font-black">12 going</p>
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">4 interested</p>
        </div>
        <button 
          onClick={() => setIsRSVPd(!isRSVPd)}
          className={cn(
            "px-10 py-4 rounded-2xl font-black text-lg transition-all active:scale-95",
            isRSVPd ? "bg-green-500/20 text-green-500 border border-green-500/30" : "bg-white text-zinc-950 shadow-xl shadow-white/10"
          )}
        >
          {isRSVPd ? (
            <span className="flex items-center gap-2">Going <Check className="w-5 h-5" /></span>
          ) : (
            'RSVP'
          )}
        </button>
      </div>
    </div>
  );
}
