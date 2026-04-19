import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Send, 
  Brain, 
  ChevronLeft, 
  MessageSquare,
  Zap,
  Shield,
  Users,
  Target
} from 'lucide-react';
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { cn } from '@/src/lib/utils';

interface Message {
  role: 'user' | 'ai';
  content: string;
  isThinking?: boolean;
}

export const VibeStrategist = ({ onBack }: { onBack: () => void }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'ai', 
      content: "I'm your Vibe Strategist. I use high-level reasoning to analyze your social DNA and help you navigate the Trust Chain. What's on your mind?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSends = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      // Add a temporary "thinking" message
      setMessages(prev => [...prev, { role: 'ai', content: '', isThinking: true }]);

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: userMessage,
        config: {
          systemInstruction: "You are the 'Vibe Strategist', an advanced AI for a social app called Vibe. Your goal is to help users improve their social standing, navigate the 'Trust Chain', and find the best 'Squads'. You have access to high-level reasoning. Be insightful, strategic, and slightly futuristic in your tone.",
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH
          }
        }
      });

      const aiResponse = response.text || "I'm processing that... the Vibe signals are complex.";
      
      setMessages(prev => {
        const filtered = prev.filter(m => !m.isThinking);
        return [...filtered, { role: 'ai', content: aiResponse }];
      });
    } catch (error) {
      console.error("Strategist Error:", error);
      setMessages(prev => {
        const filtered = prev.filter(m => !m.isThinking);
        return [...filtered, { role: 'ai', content: "My reasoning circuits are currently recalibrating. Please try again in a moment." }];
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[160] bg-zinc-950 flex flex-col"
    >
      {/* Header */}
      <div className="p-6 flex items-center gap-4 bg-zinc-950/80 backdrop-blur-xl border-b border-white/5">
        <button onClick={onBack} className="p-3 bg-white/10 rounded-full">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black">Vibe Strategist</h2>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest">High Reasoning Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 hide-scrollbar"
      >
        {messages.map((msg, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={i}
            className={cn(
              "flex flex-col max-w-[85%]",
              msg.role === 'user' ? "ml-auto items-end" : "items-start"
            )}
          >
            <div className={cn(
              "p-4 rounded-2xl text-sm font-medium leading-relaxed",
              msg.role === 'user' 
                ? "bg-purple-600 text-white rounded-tr-none" 
                : "glass-card text-white/80 rounded-tl-none border-white/10"
            )}>
              {msg.isThinking ? (
                <div className="flex items-center gap-3 py-1">
                  <div className="flex gap-1">
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="w-1.5 h-1.5 bg-purple-400 rounded-full" 
                    />
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                      className="w-1.5 h-1.5 bg-purple-400 rounded-full" 
                    />
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                      className="w-1.5 h-1.5 bg-purple-400 rounded-full" 
                    />
                  </div>
                  <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest">Analyzing Vibe Signals...</span>
                </div>
              ) : (
                msg.content
              )}
            </div>
            <span className="text-[10px] font-bold text-white/20 mt-2 uppercase tracking-widest">
              {msg.role === 'user' ? 'You' : 'Strategist'}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Suggested Prompts */}
      <div className="px-6 py-4 flex gap-2 overflow-x-auto hide-scrollbar">
        {[
          { icon: Shield, text: "Improve Trust Tier" },
          { icon: Users, text: "Find my Squad" },
          { icon: Target, text: "Social Strategy" }
        ].map((p, i) => (
          <button 
            key={i}
            onClick={() => setInput(p.text)}
            className="flex-shrink-0 flex items-center gap-2 px-4 py-2 glass-tile text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors"
          >
            <p.icon className="w-3 h-3 text-purple-400" />
            {p.text}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-zinc-950/80 backdrop-blur-2xl border-t border-white/5 pb-10">
        <div className="relative">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSends()}
            placeholder="Ask anything..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-sm font-bold focus:outline-none focus:border-purple-500/50 transition-all"
          />
          <button 
            onClick={handleSends}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 p-2 bg-purple-600 rounded-xl text-white disabled:opacity-50 disabled:scale-95 transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
