import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Map as MapIcon, Info, MessageSquare, Zap, Cpu, Wifi, Radio, Lock } from 'lucide-react';

const RainEffect = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden opacity-30">
      <div className="rain-container absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="rain-drop absolute bg-blue-400"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 100}%`,
              width: '1px',
              height: `${Math.random() * 20 + 10}px`,
              animation: `fall ${Math.random() * 0.5 + 0.5}s linear infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      <style>{`
        @keyframes fall {
          to { transform: translateY(100vh); }
        }
      `}</style>
    </div>
  );
};

const CityTerminal = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([
    { role: 'ai', content: 'SYSTEM INITIALIZED. WELCOME TO ZENITH CITY TERMINAL v2.1.21. HOW CAN CITIZEN ASSIST?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: 'ERROR: COMMUNICATION LINK SEVERED.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 left-8 right-8 md:right-auto md:w-[450px] z-50">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-black/80 backdrop-blur-xl border border-blue-500/30 rounded-lg overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.2)]"
      >
        <div className="bg-blue-500/10 px-4 py-2 border-b border-blue-500/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-blue-400" />
            <span className="text-[10px] font-mono tracking-widest text-blue-400 uppercase">Zenith OS // Command Terminal</span>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-blue-500/30" />
            <div className="w-2 h-2 rounded-full bg-blue-500/30" />
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="h-[300px] overflow-y-auto p-4 space-y-4 scrollbar-hide font-mono text-sm"
        >
          {messages.map((msg, i) => (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              key={i}
              className={`${msg.role === 'ai' ? 'text-blue-400' : 'text-purple-400'}`}
            >
              <span className="opacity-50 mr-2">[{msg.role.toUpperCase()}]</span>
              {msg.content}
            </motion.div>
          ))}
          {isTyping && (
            <div className="text-blue-400 animate-pulse">PROCESSING...</div>
          )}
        </div>

        <form onSubmit={handleSend} className="p-4 border-t border-blue-500/30 bg-blue-500/5">
          <div className="flex items-center gap-2">
            <span className="text-blue-400 font-mono text-sm">{'>'}</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter command..."
              className="bg-transparent border-none outline-none text-blue-100 placeholder:text-blue-900 w-full font-mono text-sm"
              autoFocus
            />
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const HUDOverlay = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 p-8 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-1"
        >
          <h1 className="text-6xl font-extrabold tracking-tighter text-white uppercase italic relative group">
            <span className="relative z-10">Zenith</span>
            <span className="text-blue-500 relative z-10 ml-2">2121</span>
            {/* Glitch layers */}
            <span className="absolute inset-0 text-red-500 opacity-0 group-hover:opacity-70 group-hover:translate-x-1 group-hover:translate-y-0.5 mix-blend-screen transition-all duration-75 z-0">Zenith 2121</span>
            <span className="absolute inset-0 text-cyan-500 opacity-0 group-hover:opacity-70 group-hover:-translate-x-1 group-hover:-translate-y-0.5 mix-blend-screen transition-all duration-75 z-0">Zenith 2121</span>
          </h1>
          <div className="flex items-center gap-4 text-blue-400/60 font-mono text-xs tracking-[0.2em]">
            <span className="flex items-center gap-1"><Wifi className="w-3 h-3" /> LINK: ACTIVE</span>
            <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> CPU: 82%</span>
            <span className="flex items-center gap-1"><Radio className="w-3 h-3" /> SIG: STABLE</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-right font-mono"
        >
          <div className="text-2xl text-blue-400">23:42:09</div>
          <div className="text-[10px] text-blue-400/40 uppercase">Sector 7 // District Neo-JP</div>
        </motion.div>
      </div>

      <div className="flex justify-between items-end">
        <div className="flex gap-4">
          {[Lock, Zap, Info].map((Icon, i) => (
            <div key={i} className="w-12 h-12 rounded-full border border-blue-500/20 bg-blue-500/5 flex items-center justify-center pointer-events-auto cursor-pointer hover:bg-blue-500/20 transition-colors group">
              <Icon className="w-5 h-5 text-blue-500/50 group-hover:text-blue-400" />
            </div>
          ))}
        </div>
        <div className="text-right">
          <div className="w-32 h-1 bg-blue-900 mb-2 overflow-hidden rounded-full">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '65%' }}
              transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
              className="h-full bg-blue-500" 
            />
          </div>
          <div className="text-[10px] font-mono text-blue-500/40 uppercase">Power Grid Stability</div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeLayer, setActiveLayer] = useState(0);
  
  const backgrounds = [
    "https://images.unsplash.com/photo-1545641203-7d072a14e3b2?q=80&w=2000&auto=format&fit=crop", // Tokyo Cyberpunk
    "https://images.unsplash.com/photo-1605142859862-978be7eba909?q=80&w=2000&auto=format&fit=crop", // Neon Streets
    "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=2000&auto=format&fit=crop", // Futuristic Skyscraper
  ];

  return (
    <div className="relative w-full h-screen bg-[#050505] overflow-hidden font-sans text-white selection:bg-blue-500/30">
      {/* Cinematic Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeLayer}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center grayscale-[0.2] contrast-[1.2]"
          style={{ backgroundImage: `url(${backgrounds[activeLayer]})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
        </motion.div>
      </AnimatePresence>

      <RainEffect />
      <HUDOverlay />
      <CityTerminal />

      {/* Background Switcher for interactivity */}
      <div className="fixed top-1/2 right-8 -translate-y-1/2 z-50 flex flex-col gap-4">
        {backgrounds.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveLayer(i)}
            className={`w-1 h-8 transition-all ${activeLayer === i ? 'bg-blue-500 scale-x-150' : 'bg-white/20'}`}
          />
        ))}
      </div>

      {/* Decorative Scanlines */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />
    </div>
  );
}
