import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Users, ChevronRight, Camera, Sparkles, Check } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import HomeScreen from '../main/HomeScreen';
import MapScreen from '../main/MapScreen';
import SquadsScreen from '../main/SquadsScreen';
import EventDetailsScreen from '../main/EventDetailsScreen';
import PassportScreen from '../main/PassportScreen';
import VibeRouletteScreen from '../main/VibeRouletteScreen';
import { BottomNav, Tab } from '../layout/BottomNav';

// --- Types ---

type OnboardingStep = 'splash' | 'location' | 'contacts' | 'quiz' | 'profile' | 'main';

// --- Components ---

const MainLayout = ({ userName }: { userName: string }) => {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  return (
    <div className="relative min-h-screen bg-zinc-950">
      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <HomeScreen userName={userName} hideNav onEventClick={setSelectedEvent} />
          </motion.div>
        )}
        {activeTab === 'map' && (
          <motion.div key="map" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <MapScreen />
          </motion.div>
        )}
        {activeTab === 'squads' && (
          <motion.div key="squads" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SquadsScreen />
          </motion.div>
        )}
        {activeTab === 'roulette' && (
          <motion.div key="roulette" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <VibeRouletteScreen />
          </motion.div>
        )}
        {activeTab === 'passport' && (
          <motion.div key="passport" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <PassportScreen userName={userName} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedEvent && (
          <EventDetailsScreen event={selectedEvent} onBack={() => setSelectedEvent(null)} />
        )}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

interface QuizAnswer {
  questionId: number;
  optionId: string;
}

// --- Components ---

const ProgressBar = ({ current, total }: { current: number; total: number }) => (
  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-8">
    <motion.div
      className="h-full bg-white"
      initial={{ width: 0 }}
      animate={{ width: `${(current / total) * 100}%` }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    />
  </div>
);

// 2.1 Splash Screen
const SplashScreen = ({ onNext }: { onNext: () => void }) => {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center text-center px-6 glass-card p-12 max-w-sm w-full mx-4"
      >
        <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mb-8 animate-pulse-subtle border border-white/30">
          <span className="text-5xl font-bold tracking-tighter text-white">V</span>
        </div>
        
        <h1 className="text-5xl font-black tracking-tighter text-white mb-4">
          Vibe
        </h1>
        <p className="text-lg text-white/70 font-medium mb-12 max-w-[240px]">
          Find your people. Trust the vibe.
        </p>
        
        <button
          onClick={onNext}
          className="w-full py-5 bg-white text-zinc-950 rounded-full font-bold text-lg shadow-xl hover:scale-105 active:scale-95 transition-all"
        >
          Get Started
        </button>
        
        <button className="mt-8 text-white/50 font-medium hover:text-white transition-colors">
          Already have an account? <span className="text-white underline underline-offset-4">Sign In</span>
        </button>
      </motion.div>
    </div>
  );
};

// 2.2 Location Priming
const LocationPriming = ({ onNext }: { onNext: (allowed: boolean) => void }) => {
  const handleEnable = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => onNext(true),
        () => onNext(false)
      );
    } else {
      onNext(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-12 w-full max-w-sm"
      >
        <div className="relative w-48 h-48 mx-auto mb-10">
          <div className="absolute inset-0 bg-white/10 blur-2xl rounded-full" />
          <div className="relative w-full h-full bg-white/5 rounded-full border border-white/10 flex items-center justify-center overflow-hidden">
             <MapPin className="w-16 h-16 text-white relative z-10" />
             <motion.div 
               animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
               transition={{ duration: 3, repeat: Infinity }}
               className="absolute w-24 h-24 bg-white/20 rounded-full" 
             />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4 leading-tight">
          To show you where the good energy is...
        </h2>
        <p className="text-white/60 mb-10 leading-relaxed text-sm">
          Vibe needs your location to show you nearby spots and trusted people. We never share your exact location.
        </p>

        <div className="flex flex-col gap-4 w-full">
          <button
            onClick={handleEnable}
            className="w-full py-4 bg-white text-zinc-950 rounded-full font-bold text-lg shadow-lg hover:opacity-90 active:scale-95 transition-all"
          >
            Enable Location
          </button>
          <button
            onClick={() => onNext(false)}
            className="py-2 text-white/40 font-medium hover:text-white transition-colors text-sm"
          >
            Not Now
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// 2.3 Contacts Priming
const ContactsPriming = ({ onNext }: { onNext: (synced: boolean) => void }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-12 w-full max-w-sm"
      >
        <div className="relative w-48 h-48 mx-auto mb-10 flex items-center justify-center">
          <div className="absolute inset-0 bg-white/10 blur-2xl rounded-full" />
          <div className="grid grid-cols-3 gap-3 relative z-10">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                className="w-10 h-10 bg-white/10 rounded-full border border-white/10 flex items-center justify-center text-lg"
              >
                {['😊', '😎', '👋', '✨', '🔥', '🙌'][i-1]}
              </motion.div>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">
          Vibe works best with friends.
        </h2>
        <p className="text-white/60 mb-8 leading-relaxed text-sm">
          Sync your contacts to see who's already here and build your Trust Chain. Your contacts are hashed—we never see the actual numbers.
        </p>

        <div className="bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-2xl p-4 mb-8 flex items-center gap-4 text-left">
          <div className="w-10 h-10 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-xl flex items-center justify-center text-xl">
            🎁
          </div>
          <div>
            <p className="font-bold text-white text-sm">Get a +10% Boost</p>
            <p className="text-xs text-white/40">on your first Trust Badge when you sync contacts.</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <button
            onClick={() => onNext(true)}
            className="w-full py-4 bg-white text-zinc-950 rounded-full font-bold text-lg shadow-lg hover:opacity-90 active:scale-95 transition-all"
          >
            Sync Contacts
          </button>
          <button
            onClick={() => onNext(false)}
            className="py-2 text-white/40 font-medium hover:text-white transition-colors text-sm"
          >
            Skip for now
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// 2.4 Quiz Screen
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Pick an energy that describes you.",
    options: [
      { id: 'playful', label: 'Playful', sub: 'I bring the fun', icon: '🎲' },
      { id: 'thinker', label: 'Deep Thinker', sub: 'I love good convo', icon: '🧠' },
      { id: 'chill', label: 'Chill', sub: "I'm a calming presence", icon: '🌿' },
      { id: 'inclusive', label: 'Inclusive', sub: 'I make sure everyone feels welcome', icon: '🤲' },
      { id: 'wildcard', label: 'Wildcard', sub: 'It depends on the day', icon: '🃏' },
    ]
  },
  {
    id: 2,
    question: "What drains you at events?",
    options: [
      { id: 'smalltalk', label: 'Small talk', icon: '💬' },
      { id: 'noise', label: 'Loud noises', icon: '🔊' },
      { id: 'strangers', label: 'Not knowing anyone', icon: '👤' },
      { id: 'flakers', label: 'People who flake', icon: '🏃' },
    ]
  },
  {
    id: 3,
    question: "Ideal hangout size?",
    options: [
      { id: 'intimate', label: '1-2 intimate', icon: '👥' },
      { id: 'cozy', label: '3-5 cozy', icon: '🏠' },
      { id: 'lively', label: '6-10 lively', icon: '🎉' },
      { id: 'merrier', label: 'The more the merrier', icon: '🏟️' },
    ]
  },
  {
    id: 4,
    question: "When do you usually decide to go out?",
    options: [
      { id: 'ahead', label: 'Days ahead', icon: '📅' },
      { id: 'dayof', label: 'Day of', icon: '☀️' },
      { id: 'lastmin', label: 'Last minute', icon: '⚡' },
    ]
  },
  {
    id: 5,
    question: "A great night ends with...",
    options: [
      { id: 'convo', label: 'Deep convo', icon: '🗣️' },
      { id: 'dancing', label: 'Dancing', icon: '💃' },
      { id: 'snack', label: 'Late-night snack', icon: '🍕' },
      { id: 'planning', label: 'Planning the next one', icon: '📝' },
    ]
  }
];

const QuizScreen = ({ onFinish }: { onFinish: (answers: QuizAnswer[]) => void }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);

  const handleNext = () => {
    if (!selectedOption) return;
    
    const newAnswers = [...answers, { questionId: QUIZ_QUESTIONS[currentQuestion].id, optionId: selectedOption }];
    setAnswers(newAnswers);
    
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
    } else {
      onFinish(newAnswers);
    }
  };

  const question = QUIZ_QUESTIONS[currentQuestion];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="glass-card p-10 w-full max-w-lg"
      >
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold text-white/50 uppercase tracking-[2px]">Step {currentQuestion + 1} of 5</span>
              <ProgressBar current={currentQuestion + 1} total={QUIZ_QUESTIONS.length} />
            </div>
            <h2 className="text-2xl font-bold leading-tight">{question.question}</h2>
          </div>

          <div className="grid gap-3">
            {question.options.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedOption(option.id)}
                className={cn(
                  "w-full p-4 glass-tile flex items-center gap-4",
                  selectedOption === option.id && "glass-tile-selected"
                )}
              >
                <span className="text-2xl">{option.icon}</span>
                <div className="flex-1">
                  <p className="font-bold">{option.label}</p>
                  {'sub' in option && (
                    <p className={cn(
                      "text-xs",
                      selectedOption === option.id ? "text-zinc-950/50" : "text-white/50"
                    )}>
                      {option.sub}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={!selectedOption}
            className={cn(
              "w-full py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 mt-4",
              selectedOption 
                ? "bg-white text-zinc-950 shadow-lg" 
                : "bg-white/20 text-white/30 cursor-not-allowed"
            )}
          >
            {currentQuestion === QUIZ_QUESTIONS.length - 1 ? 'Finish' : 'Continue to Step ' + (currentQuestion + 2)}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// 3.1 AI Avatar Generator
const generateAIAvatar = (answers: QuizAnswer[]) => {
  // Map quiz answers to visual elements
  const energy = answers.find(a => a.questionId === 1)?.optionId || 'wildcard';
  const size = answers.find(a => a.questionId === 3)?.optionId || 'cozy';
  const end = answers.find(a => a.questionId === 5)?.optionId || 'snack';

  const colors: Record<string, string> = {
    playful: 'from-pink-500 to-orange-400',
    thinker: 'from-blue-600 to-indigo-400',
    chill: 'from-emerald-500 to-teal-300',
    inclusive: 'from-purple-500 to-pink-400',
    wildcard: 'from-zinc-500 to-zinc-300'
  };

  const shapes: Record<string, string> = {
    intimate: 'rounded-full',
    cozy: 'rounded-[40px]',
    lively: 'rounded-3xl rotate-45',
    merrier: 'rounded-xl scale-110'
  };

  const icons: Record<string, string> = {
    convo: '🗣️',
    dancing: '💃',
    snack: '🍕',
    planning: '📝'
  };

  const seed = Math.floor(Math.random() * 1000);
  return `https://api.dicebear.com/7.x/abstract/svg?seed=${seed}&backgroundColor=${colors[energy].split(' ')[0].replace('from-', '')}&icon=${icons[end]}`;
};

// 2.5 Profile Setup
const ProfileSetupScreen = ({ 
  quizAnswers, 
  onComplete 
}: { 
  quizAnswers: QuizAnswer[];
  onComplete: (data: { name: string; photo: string | null }) => void 
}) => {
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [showPhotoOptions, setShowPhotoOptions] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handlePhotoUpload = () => {
    setPhoto('https://picsum.photos/seed/vibe-user/200/200');
    setShowPhotoOptions(false);
  };

  const handleAIAvatar = () => {
    setIsGenerating(true);
    setShowPhotoOptions(false);
    
    // Simulate AI generation delay
    setTimeout(() => {
      const avatar = generateAIAvatar(quizAnswers);
      setPhoto(avatar);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col px-6 py-10 items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-12 w-full max-w-sm flex flex-col items-center relative"
      >
        <div className="relative mb-10 group">
          <button 
            onClick={() => setShowPhotoOptions(true)}
            className="w-32 h-32 rounded-full bg-white/5 border border-dashed border-white/20 flex flex-col items-center justify-center overflow-hidden transition-all hover:border-white group relative"
          >
            {isGenerating ? (
              <div className="flex flex-col items-center gap-2">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full"
                />
                <span className="text-[8px] font-black text-purple-400 uppercase tracking-widest">Generating...</span>
              </div>
            ) : photo ? (
              <img src={photo} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              <>
                <Camera className="w-8 h-8 text-white/30 mb-1 group-hover:text-white transition-colors" />
                <span className="text-[10px] font-bold text-white/30 group-hover:text-white uppercase tracking-tighter">Add Photo</span>
              </>
            )}
          </button>
          <div className="absolute -bottom-1 -right-1 bg-white p-2 rounded-full shadow-lg">
            <Sparkles className="w-4 h-4 text-zinc-950" />
          </div>

          <AnimatePresence>
            {showPhotoOptions && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 z-50 glass-card p-2 shadow-2xl border-white/20"
              >
                <button 
                  onClick={handlePhotoUpload}
                  className="w-full p-3 flex items-center gap-3 hover:bg-white/10 rounded-xl transition-colors text-left"
                >
                  <Camera className="w-4 h-4 text-white/60" />
                  <span className="text-xs font-bold">Upload Photo</span>
                </button>
                <button 
                  onClick={handleAIAvatar}
                  className="w-full p-3 flex items-center gap-3 hover:bg-white/10 rounded-xl transition-colors text-left"
                >
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold">Use AI Avatar</span>
                </button>
                <div className="h-px bg-white/5 my-1" />
                <button 
                  onClick={() => setShowPhotoOptions(false)}
                  className="w-full p-3 text-center text-[10px] font-black text-white/20 uppercase tracking-widest hover:text-white/40 transition-colors"
                >
                  Cancel
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-full space-y-6 mb-10">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-white/50 uppercase tracking-[2px] ml-1">Your first name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex"
              className="w-full bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-2xl px-6 py-4 text-lg font-bold focus:border-white focus:outline-none transition-all placeholder:text-white/20"
            />
          </div>

          <div className="bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-2xl p-5 w-full">
             <div className="flex items-center justify-between mb-4">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-white/10 backdrop-blur-[25px] border border-white/20 rounded-lg flex items-center justify-center text-lg">🆕</div>
                 <p className="font-bold text-sm">Newcomer Badge</p>
               </div>
               <span className="text-[10px] font-bold text-white bg-white/10 backdrop-blur-[25px] border border-white/20 px-2 py-1 rounded uppercase tracking-wider">Active</span>
             </div>
             <div className="space-y-2">
               <div className="flex justify-between text-[10px] font-bold text-white/40">
                 <span>Progress</span>
                 <span>0/1</span>
               </div>
               <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                 <div className="w-0 h-full bg-white" />
               </div>
               <p className="text-[10px] text-white/40 italic">Attend 1 event → Earn 'Good Vibe' tag</p>
             </div>
          </div>
        </div>

        <button
          onClick={() => onComplete({ name, photo })}
          disabled={!name.trim()}
          className={cn(
            "w-full py-4 rounded-full font-bold text-lg transition-all",
            name.trim() 
              ? "bg-white text-zinc-950 shadow-lg hover:opacity-90 active:scale-95" 
              : "bg-white/20 text-white/30 cursor-not-allowed"
          )}
        >
          Enter Vibe
        </button>
      </motion.div>
    </div>
  );
};

// --- Main Onboarding Flow ---

export default function OnboardingFlow() {
  const [step, setStep] = useState<OnboardingStep>('splash');
  const [onboardingData, setOnboardingData] = useState({
    locationAllowed: false,
    contactsSynced: false,
    quizAnswers: [] as QuizAnswer[],
    profile: { name: '', photo: null as string | null }
  });

  const nextStep = (next: OnboardingStep) => setStep(next);

  return (
    <div className="relative min-h-screen text-white font-sans selection:bg-white/30">
      <div className="mesh-background" />
      
      <div className="absolute top-10 left-10 text-xs font-bold text-white/50 uppercase tracking-[2px] hidden md:flex items-center gap-3">
        <span className={cn(step === 'splash' && "text-white")}>Splash</span>
        <span>→</span>
        <span className={cn((step === 'location' || step === 'contacts') && "text-white")}>Permission</span>
        <span>→</span>
        <span className={cn(step === 'quiz' && "text-white")}>The Quiz</span>
        <span>→</span>
        <span className={cn(step === 'profile' && "text-white")}>Profile</span>
      </div>

      <div className="absolute top-10 right-10 text-xl font-black tracking-tighter hidden md:block">
        Vibe
      </div>

      <AnimatePresence mode="wait">
        {step === 'splash' && (
          <motion.div key="splash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full">
            <SplashScreen onNext={() => nextStep('location')} />
          </motion.div>
        )}
        
        {step === 'location' && (
          <motion.div key="location" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="h-full">
            <LocationPriming onNext={(allowed) => {
              setOnboardingData(prev => ({ ...prev, locationAllowed: allowed }));
              nextStep('contacts');
            }} />
          </motion.div>
        )}

        {step === 'contacts' && (
          <motion.div key="contacts" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="h-full">
            <ContactsPriming onNext={(synced) => {
              setOnboardingData(prev => ({ ...prev, contactsSynced: synced }));
              nextStep('quiz');
            }} />
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div key="quiz" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="h-full">
            <QuizScreen onFinish={(answers) => {
              setOnboardingData(prev => ({ ...prev, quizAnswers: answers }));
              nextStep('profile');
            }} />
          </motion.div>
        )}

        {step === 'profile' && (
          <motion.div key="profile" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="h-full">
            <ProfileSetupScreen 
              quizAnswers={onboardingData.quizAnswers}
              onComplete={(profile) => {
                setOnboardingData(prev => ({ ...prev, profile }));
                nextStep('main');
              }} 
            />
          </motion.div>
        )}

        {step === 'main' && (
          <motion.div key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full">
            <MainLayout userName={onboardingData.profile.name || 'Friend'} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
