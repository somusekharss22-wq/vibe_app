import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useDragControls } from 'motion/react';
import { 
  MapPin, 
  Search, 
  ChevronUp, 
  ChevronDown, 
  Navigation, 
  Zap, 
  Users, 
  Shield, 
  Target, 
  Star,
  Clock,
  X,
  Check,
  Globe,
  Lock
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { MOCK_USERS, UserProfile } from '@/src/constants/mockData';
import { UserDetailView } from './UserDetailView';

// --- Mock Data ---

const VENUES = [
  {
    id: 1,
    name: 'Eastside Pies',
    address: '1401 Rosewood Ave, Austin, TX',
    type: 'Pizza',
    energy: { chill: 30, playful: 70 },
    vibes: [
      { label: 'Playful', value: 70 },
      { label: 'Conversationalist', value: 20 },
      { label: 'Chill', value: 10 }
    ],
    vibersCount: 8,
    images: ['https://picsum.photos/seed/pizza1/400/300', 'https://picsum.photos/seed/pizza2/400/300'],
    beacons: [
      { id: 1, user: 'Sarah', avatar: 'https://picsum.photos/seed/sarah/100/100', message: 'Join for 1 drink' }
    ],
    x: 40, y: 30, // Simulated coordinates
    heat: 'high'
  },
  {
    id: 2,
    name: 'Radio Coffee',
    address: '4204 Menchaca Rd, Austin, TX',
    type: 'Coffee',
    energy: { chill: 80, playful: 20 },
    vibes: [
      { label: 'Deep Thinker', value: 60 },
      { label: 'Chill', value: 30 },
      { label: 'Inclusive', value: 10 }
    ],
    vibersCount: 15,
    images: ['https://picsum.photos/seed/coffee1/400/300'],
    beacons: [],
    x: 60, y: 70,
    heat: 'chill'
  },
  {
    id: 3,
    name: 'Zilker Park',
    address: '2100 Barton Springs Rd, Austin, TX',
    type: 'Park',
    energy: { chill: 90, playful: 10 },
    vibes: [
      { label: 'Chill', value: 80 },
      { label: 'Wildcard', value: 20 }
    ],
    vibersCount: 42,
    images: ['https://picsum.photos/seed/park1/400/300'],
    beacons: [],
    x: 20, y: 50,
    heat: 'mixed'
  }
];

const FILTERS = [
  { id: 'heat', label: 'Heat', icon: <FlameIcon /> },
  { id: 'crew', label: 'Crew', icon: <Users className="w-4 h-4" /> },
  { id: 'safe', label: 'Safe Space', icon: <Shield className="w-4 h-4" /> },
  { id: 'match', label: 'Vibe Match', icon: <Target className="w-4 h-4" /> },
  { id: 'picks', label: 'Venue Picks', icon: <Star className="w-4 h-4" /> },
];

function FlameIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

// --- Components ---

const CreateBeaconModal = ({ isOpen, onClose, venue }: { isOpen: boolean; onClose: () => void; venue: any }) => {
  const [step, setStep] = useState(1);
  const [duration, setDuration] = useState('1 hour');
  const [energy, setEnergy] = useState('Wind Down');
  const [visibility, setVisibility] = useState('Trust Chain only');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm px-4 pb-8"
    >
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        className="glass-card w-full max-w-md p-8 relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full">
          <X className="w-5 h-5" />
        </button>

        <div className="mb-8">
          <div className="flex gap-2 mb-2">
            {[1, 2, 3].map(i => (
              <div key={i} className={cn("h-1 flex-1 rounded-full", i <= step ? "bg-white" : "bg-white/10")} />
            ))}
          </div>
          <h2 className="text-2xl font-black">Drop a Beacon</h2>
          <p className="text-white/50 text-sm">at {venue?.name || 'Nearby Venue'}</p>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Select Venue</p>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input 
                    type="text" 
                    placeholder="Search venues..." 
                    className="w-full bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-2xl py-4 pl-12 pr-4 focus:border-white focus:outline-none"
                    value={venue?.name || ''}
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  {VENUES.slice(0, 2).map(v => (
                    <button key={v.id} className="w-full p-4 glass-tile flex items-center gap-3 text-left">
                      <div className="w-10 h-10 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-xl flex items-center justify-center">📍</div>
                      <div>
                        <p className="font-bold text-sm">{v.name}</p>
                        <p className="text-xs text-white/40">{v.address}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={() => setStep(2)} className="w-full py-4 bg-white text-zinc-950 rounded-full font-bold">Next</button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-2">For the next...</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['30 mins', '1 hour', '2 hours', 'Until I leave'].map(d => (
                      <button 
                        key={d} 
                        onClick={() => setDuration(d)}
                        className={cn("py-3 rounded-xl border text-xs font-bold transition-all", duration === d ? "bg-white text-zinc-950 border-white" : "bg-white/5 border-white/10 text-white/60")}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-2">Visibility</label>
                  <div className="space-y-2">
                    {[
                      { id: 'Trust Chain only', icon: <Users className="w-4 h-4" /> },
                      { id: 'All Vibers', icon: <Globe className="w-4 h-4" /> },
                      { id: 'My Squads only', icon: <Lock className="w-4 h-4" /> }
                    ].map(v => (
                      <button 
                        key={v.id} 
                        onClick={() => setVisibility(v.id)}
                        className={cn("w-full p-4 rounded-xl border flex items-center gap-3 text-sm font-bold transition-all", visibility === v.id ? "bg-white text-zinc-950 border-white" : "bg-white/10 backdrop-blur-[25px] border-white/20 text-white/60")}
                      >
                        {v.icon}
                        {v.id}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-2">Message (Optional)</label>
                  <textarea 
                    placeholder="Looking for..." 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-2xl p-4 h-24 focus:border-white focus:outline-none resize-none"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-4 bg-white/10 text-white rounded-full font-bold">Back</button>
                <button onClick={() => setStep(3)} className="flex-1 py-4 bg-white text-zinc-950 rounded-full font-bold">Next</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="glass-tile p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/40 text-xs font-bold uppercase">Venue</span>
                  <span className="font-bold">{venue?.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/40 text-xs font-bold uppercase">Duration</span>
                  <span className="font-bold">{duration}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/40 text-xs font-bold uppercase">Visibility</span>
                  <span className="font-bold">{visibility}</span>
                </div>
                {message && (
                  <div className="pt-4 border-t border-white/10">
                    <span className="text-white/40 text-xs font-bold uppercase block mb-2">Message</span>
                    <p className="text-sm italic">"{message}"</p>
                  </div>
                )}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 py-4 bg-white/10 text-white rounded-full font-bold">Back</button>
                <button onClick={onClose} className="flex-1 py-4 bg-white text-zinc-950 rounded-full font-bold flex items-center justify-center gap-2">
                  Drop Beacon <Zap className="w-4 h-4 fill-zinc-950" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default function MapScreen() {
  const [selectedFilter, setSelectedFilter] = useState('heat');
  const [selectedVenue, setSelectedVenue] = useState<any>(null);
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isBeaconModalOpen, setIsBeaconModalOpen] = useState(false);

  const handleVenueClick = (venue: any) => {
    setSelectedVenue(venue);
    setSelectedUser(null);
    setIsExpanded(false);
  };

  const handleAction = (actionId: string, userId: string) => {
    console.log(`Action ${actionId} triggered for user ${userId}`);
  };

  return (
    <div className="relative h-screen w-full bg-zinc-950 overflow-hidden">
      {/* Simulated Map View */}
      <div className="absolute inset-0 bg-[#1a1a1a]">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        {/* Heat Layer */}
        {selectedFilter === 'heat' && (
          <AnimatePresence>
            {VENUES.map(v => (
              <motion.div 
                key={`heat-${v.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                className={cn(
                  "absolute w-64 h-64 -translate-x-1/2 -translate-y-1/2 blur-3xl rounded-full pointer-events-none",
                  v.heat === 'high' ? "map-gradient-heat" : v.heat === 'chill' ? "map-gradient-chill" : "bg-purple-500/20"
                )}
                style={{ left: `${v.x}%`, top: `${v.y}%` }}
              />
            ))}
          </AnimatePresence>
        )}

        {/* User Pins */}
        {MOCK_USERS.map((user, i) => (
          <motion.button
            key={user.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => {
              setSelectedUser(user);
              setSelectedVenue(null);
            }}
            className="absolute z-10 group"
            style={{ 
              top: `${25 + (i * 15)}%`, 
              left: `${35 + (i * 12)}%` 
            }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-purple-500/20 blur-lg rounded-full animate-pulse-ring" />
              <div className={cn(
                "relative w-12 h-12 rounded-full p-0.5 bg-gradient-to-br from-purple-500 to-indigo-600 shadow-2xl transition-all group-hover:scale-110",
                selectedUser?.id === user.id ? "ring-4 ring-white" : "ring-2 ring-white/20"
              )}>
                <img src={user.avatar} className="w-full h-full rounded-full border-2 border-zinc-950" alt="" />
              </div>
              <div className="absolute -top-1 -right-1 bg-green-500 w-3.5 h-3.5 rounded-full border-2 border-zinc-950" />
              
              {/* Mini Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="glass-card px-3 py-1.5 whitespace-nowrap">
                  <p className="text-[10px] font-black">{user.name}</p>
                  <p className="text-[8px] font-bold text-green-500">{user.matchPercentage}% Match</p>
                </div>
              </div>
            </div>
          </motion.button>
        ))}

        {/* Venue Pins */}
        {VENUES.map(v => (
          <button 
            key={v.id}
            onClick={() => handleVenueClick(v)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${v.x}%`, top: `${v.y}%` }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 blur-lg rounded-full animate-pulse-ring" />
              <div className={cn(
                "relative w-10 h-10 rounded-2xl border-2 flex items-center justify-center transition-all group-hover:scale-110",
                selectedVenue?.id === v.id ? "bg-white border-white text-zinc-950" : "bg-zinc-900 border-white/20 text-white"
              )}>
                {v.type === 'Pizza' ? '🍕' : v.type === 'Coffee' ? '☕' : '🌳'}
              </div>
            </div>
          </button>
        ))}

        {/* User Location Marker */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg shadow-blue-500/50" />
          <div className="absolute inset-0 bg-blue-500/30 rounded-full animate-ping" />
        </div>
      </div>

      {/* Header & Filter Bar */}
      <div className="absolute top-0 left-0 w-full p-6 space-y-4 z-40">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input 
              type="text" 
              placeholder="Find a vibe..." 
              className="w-full bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full py-3 pl-12 pr-4 focus:border-white focus:outline-none"
            />
          </div>
          <button className="bg-white/10 backdrop-blur-[25px] border border-white/20 p-3 rounded-full">
            <Navigation className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setSelectedFilter(f.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold transition-all whitespace-nowrap",
                selectedFilter === f.id ? "bg-white text-zinc-950 border-white" : "bg-zinc-950/50 backdrop-blur-xl border-white/10 text-white/60"
              )}
            >
              {f.icon}
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Venue Bottom Sheet */}
      <AnimatePresence>
        {selectedVenue && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: isExpanded ? 0 : 'calc(100% - 180px)' }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute bottom-0 left-0 w-full z-50"
          >
            <div className="glass-card bottom-sheet-shadow rounded-t-[40px] p-8 pb-12 max-h-[85vh] overflow-y-auto hide-scrollbar">
              {/* Handle */}
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-12 h-1.5 bg-white/10 rounded-full mx-auto mb-8 hover:bg-white/20 transition-colors" 
              />

              {/* Peek State */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-black mb-1">{selectedVenue.name}</h2>
                  <p className="text-white/40 text-sm">{selectedVenue.address}</p>
                </div>
                <button onClick={() => setSelectedVenue(null)} className="p-2 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex gap-4 mb-8">
                <div className="flex-1 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-2xl p-4">
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">Current Vibe</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden flex">
                      <div className="h-full bg-blue-500" style={{ width: `${selectedVenue.energy.chill}%` }} />
                      <div className="h-full bg-orange-500" style={{ width: `${selectedVenue.energy.playful}%` }} />
                    </div>
                  </div>
                  <div className="flex justify-between mt-2 text-[10px] font-bold">
                    <span className="text-blue-400">{selectedVenue.energy.chill}% Chill</span>
                    <span className="text-orange-400">{selectedVenue.energy.playful}% Playful</span>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center min-w-[100px]">
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Who's Here?</p>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-green-500" />
                    <span className="text-lg font-black">{selectedVenue.vibersCount}</span>
                  </div>
                </div>
              </div>

              {/* Expanded State */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-10"
                  >
                    {/* Image Carousel */}
                    <div className="flex gap-4 overflow-x-auto hide-scrollbar">
                      {selectedVenue.images.map((img: string, i: number) => (
                        <img key={i} src={img} className="w-64 h-48 object-cover rounded-3xl flex-shrink-0" alt="" />
                      ))}
                    </div>

                    {/* Vibe Energy Breakdown */}
                    <div className="space-y-4">
                      <h3 className="font-black text-lg">Vibe Energy Breakdown</h3>
                      <div className="space-y-3">
                        {selectedVenue.vibes.map((v: any) => (
                          <div key={v.label} className="space-y-1.5">
                            <div className="flex justify-between text-xs font-bold">
                              <span>{v.label}</span>
                              <span className="text-white/50">{v.value}%</span>
                            </div>
                            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${v.value}%` }}
                                className="h-full bg-white" 
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Active Beacons */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-black text-lg">Active Beacons</h3>
                        <span className="text-xs font-bold text-white/40">{selectedVenue.beacons.length} active</span>
                      </div>
                      {selectedVenue.beacons.length > 0 ? (
                        <div className="flex gap-4 overflow-x-auto hide-scrollbar">
                          {selectedVenue.beacons.map((b: any) => (
                            <div key={b.id} className="min-w-[240px] bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4">
                              <img src={b.avatar} className="w-10 h-10 rounded-full" alt="" />
                              <div>
                                <p className="font-bold text-sm">{b.user}</p>
                                <p className="text-xs text-white/50 italic">"{b.message}"</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="bg-white/5 rounded-2xl p-8 text-center border border-dashed border-white/10">
                          <p className="text-white/40 text-sm mb-4">No Beacons nearby. Be the spark!</p>
                          <button 
                            onClick={() => setIsBeaconModalOpen(true)}
                            className="px-6 py-2 bg-white/10 rounded-full text-xs font-bold hover:bg-white/20 transition-all"
                          >
                            Drop a Beacon
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <button className="py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-zinc-950 rounded-2xl font-black text-lg shadow-lg shadow-green-500/20">
                        Check In
                      </button>
                      <button 
                        onClick={() => setIsBeaconModalOpen(true)}
                        className="py-4 border-2 border-white/20 rounded-2xl font-black text-lg hover:bg-white/5 transition-all"
                      >
                        Drop Beacon
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Beacon Modal */}
      <AnimatePresence>
        {isBeaconModalOpen && (
          <CreateBeaconModal 
            isOpen={isBeaconModalOpen} 
            onClose={() => setIsBeaconModalOpen(false)} 
            venue={selectedVenue} 
          />
        )}
      </AnimatePresence>

      {/* User Detail View */}
      <AnimatePresence>
        {selectedUser && (
          <UserDetailView 
            user={selectedUser} 
            onClose={() => setSelectedUser(null)} 
            onAction={handleAction}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
