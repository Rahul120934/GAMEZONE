import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  PlusCircle, 
  Smile, 
  Mic, 
  Pin as PushPin, 
  X, 
  Zap, 
  Star, 
  Rocket, 
  Sword,
  Bot,
  Loader2
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const realms = [
  { id: 'cyberpunk', name: 'Cyberpunk 2077', icon: Zap, active: '1.2k Active', color: 'text-primary' },
  { id: 'elden', name: 'Elden Ring', icon: Star, active: '450 Players', color: 'text-on-surface-variant' },
  { id: 'starfield', name: 'Starfield', icon: Rocket, active: '2.1k Players', color: 'text-on-surface-variant' },
  { id: 'valorant', name: 'Valorant', icon: Sword, active: '8.9k Players', color: 'text-on-surface-variant' },
];

const initialMessages = [
  { id: 1, user: 'GlitchMaster_99', time: '14:20', text: "Has anyone found the secret cache in the Dogtown sector yet? I've been looking for hours! 🌃", avatar: 'https://picsum.photos/seed/gm/100/100', color: 'text-secondary' },
  { id: 2, user: 'SynthWave_Rider', time: '14:22', text: "Yeah, it's behind the neon billboard on the 4th floor. Look for a broken terminal!", avatar: 'https://picsum.photos/seed/sw/100/100', color: 'text-primary' },
  { id: 3, user: 'V-Nomad', time: '14:25', text: "Thanks! Heading there now. Anyone want to squad up for the boss fight after?", avatar: 'https://picsum.photos/seed/vn/100/100', color: 'text-white', isMe: true },
  { id: 4, user: 'Void_Stalker', time: '14:26', text: "I'm down. Sent you an invite.", avatar: 'https://picsum.photos/seed/vs/100/100', color: 'text-error' },
];

const users = [
  { name: 'Neo_Admin', status: 'Online', role: 'admin', avatar: 'https://picsum.photos/seed/admin/100/100' },
  { name: 'Kael_Thas', status: 'Playing Cyberpunk 2077', role: 'user', avatar: 'https://picsum.photos/seed/kael/100/100' },
  { name: 'Lumina_X', status: 'Streaming on Twitch', role: 'user', avatar: 'https://picsum.photos/seed/lumina/100/100' },
  { name: 'GHOST_PROTO', status: 'Online', role: 'user', avatar: 'https://picsum.photos/seed/ghost/100/100' },
];

export default function Home() {
  const [activeRealm, setActiveRealm] = useState('cyberpunk');
  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const newUserMsg = {
      id: Date.now(),
      user: 'V-Nomad',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: inputText,
      avatar: 'https://picsum.photos/seed/me/100/100',
      color: 'text-white',
      isMe: true
    };

    setMessages(prev => [...prev, newUserMsg]);
    const currentInput = inputText;
    setInputText('');

    if (currentInput.toLowerCase().startsWith('/ai ')) {
      setIsAiLoading(true);
      try {
        const prompt = currentInput.slice(4);
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: prompt,
          config: {
            systemInstruction: "You are the GameZone AI Assistant. You provide expert gaming tips, lore, and community help in a cool, cyberpunk-inspired tone. Keep responses concise and use gaming lingo."
          }
        });

        const aiMsg = {
          id: Date.now() + 1,
          user: 'GameZone_AI',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: response.text || "I'm having trouble connecting to the neural link...",
          avatar: 'https://picsum.photos/seed/bot/100/100',
          color: 'text-primary',
          isAi: true
        };
        setMessages(prev => [...prev, aiMsg]);
      } catch (error) {
        console.error("AI Error:", error);
      } finally {
        setIsAiLoading(false);
      }
    }
  };

  return (
    <div className="flex h-full bg-surface-container-lowest">
      {/* Realms Panel */}
      <section className="w-64 bg-surface-container-low flex flex-col shrink-0">
        <div className="p-6 bg-surface-container">
          <h2 className="text-[1.75rem] font-headline font-bold text-primary uppercase tracking-tight">Realms</h2>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar py-4 px-2 space-y-1">
          {realms.map((realm) => (
            <button
              key={realm.id}
              onClick={() => setActiveRealm(realm.id)}
              className={cn(
                "w-full group flex items-center gap-4 p-3 transition-all relative",
                activeRealm === realm.id 
                  ? "bg-surface-container-high" 
                  : "hover:bg-surface-container"
              )}
            >
              {activeRealm === realm.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
              )}
              <div className={cn(
                "w-12 h-12 flex items-center justify-center",
                activeRealm === realm.id ? "bg-primary/10 text-primary" : "bg-surface-container-highest text-on-surface-variant"
              )}>
                <realm.icon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className={cn("font-headline font-bold text-[0.6875rem] tracking-[0.1rem] uppercase truncate", activeRealm === realm.id ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface")}>
                  {realm.name}
                </p>
                <p className="text-[0.625rem] text-on-surface-variant uppercase tracking-[0.05rem] font-mono mt-1">
                  {realm.active}
                </p>
              </div>
            </button>
          ))}
        </div>
        
        {/* User Quick Profile */}
        <div className="p-6 bg-surface-container flex items-center gap-4">
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/me/100/100" 
              alt="Me" 
              className="w-10 h-10 grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-tertiary"></div>
          </div>
          <div className="flex-1">
            <p className="text-[0.6875rem] font-bold tracking-[0.1rem] uppercase">V-Nomad</p>
            <p className="text-[0.625rem] text-on-surface-variant uppercase tracking-[0.05rem]">Online</p>
          </div>
          <Mic className="w-4 h-4 text-on-surface-variant hover:text-on-surface cursor-pointer" />
        </div>
      </section>

      {/* Main Chat Area */}
      <section className="flex-1 flex flex-col bg-surface-container-lowest relative">
        {/* Pinned Message */}
        <div className="p-4 bg-surface-container-high flex items-center gap-4 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
          <PushPin className="w-4 h-4 text-primary" />
          <p className="text-[0.6875rem] text-on-surface-variant font-headline font-bold tracking-[0.05rem] uppercase">
            Tournament registration for the <span className="text-primary">Neon Cup</span> closes in 2 hours!
          </p>
          <button className="ml-auto text-on-surface-variant hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Message Thread */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto custom-scrollbar">
          {messages.map((msg, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              key={msg.id} 
              className={cn(
                "p-6 flex gap-6",
                idx % 2 === 0 ? "bg-surface-container-lowest" : "bg-surface-container-low",
                msg.isMe && "flex-row-reverse text-right"
              )}
            >
              <div className="relative shrink-0">
                <img 
                  src={msg.avatar} 
                  alt={msg.user} 
                  className={cn("w-12 h-12 grayscale", msg.isAi && "ring-2 ring-primary grayscale-0")}
                  referrerPolicy="no-referrer"
                />
                {msg.isAi && (
                  <div className="absolute -top-1 -right-1 bg-primary text-on-primary p-1">
                    <Bot className="w-3 h-3" />
                  </div>
                )}
              </div>
              <div className={cn("flex flex-col gap-2 max-w-[75%]", msg.isMe && "items-end")}>
                <div className={cn("flex items-center gap-3", msg.isMe && "flex-row-reverse")}>
                  <span className={cn("font-headline font-bold text-[0.6875rem] tracking-[0.1rem] uppercase", msg.color)}>{msg.user}</span>
                  <span className="text-[0.625rem] text-on-surface-variant font-mono uppercase tracking-[0.05rem]">{msg.time}</span>
                </div>
                <div className={cn(
                  "text-[0.9375rem] leading-relaxed font-body p-4 relative",
                  msg.isMe ? "text-primary bg-primary/5" : msg.isAi ? "text-on-primary-container kinetic-gradient ambient-glow-primary" : "text-white bg-surface-container-high"
                )}>
                  {msg.isAi && <div className="absolute -left-1 -top-1 w-2 h-2 bg-tertiary" />}
                  {msg.text}
                </div>
              </div>
            </motion.div>
          ))}
          {isAiLoading && (
            <div className="p-6 flex gap-6 bg-surface-container-low">
              <div className="w-12 h-12 bg-surface-container-highest flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
              <div className="text-[0.6875rem] font-headline font-bold tracking-[0.1rem] uppercase text-on-surface-variant flex items-center">
                Neural link establishing...
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-8">
          <div className="bg-surface-container-high p-1 relative group">
            <div className="flex items-end gap-2">
              <button className="p-3 text-on-surface-variant hover:text-primary transition-colors">
                <PlusCircle className="w-6 h-6" />
              </button>
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                placeholder="MESSAGE #CYBERPUNK-2077... (USE /AI FOR TIPS)" 
                className="flex-1 bg-transparent border-none focus:ring-0 text-[0.6875rem] tracking-[0.05rem] py-4 resize-none max-h-32 custom-scrollbar placeholder-on-surface-variant uppercase font-headline"
                rows={1}
              />
              <div className="flex items-center gap-2 pr-2 pb-2">
                <button className="p-3 text-on-surface-variant hover:text-secondary transition-colors">
                  <Smile className="w-6 h-6" />
                </button>
                <button 
                  onClick={handleSendMessage}
                  className="kinetic-gradient text-on-primary-container p-4 hover:ambient-glow-primary transition-all active:translate-y-0.5"
                >
                  <Send className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-tertiary scale-x-0 group-focus-within:scale-x-100 transition-transform origin-left" />
          </div>
        </div>
      </section>

      {/* Users Panel */}
      <section className="w-72 bg-surface-container-low shrink-0 hidden lg:flex flex-col">
        <div className="p-6 bg-surface-container">
          <h2 className="text-[0.6875rem] font-headline font-bold text-on-surface-variant uppercase tracking-[0.1rem]">
            Active Operatives — 42
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
          <div>
            <h3 className="text-[0.625rem] font-mono text-on-surface-variant uppercase tracking-[0.1rem] mb-4">Administrators</h3>
            <div className="space-y-4">
              {users.filter(u => u.role === 'admin').map(user => (
                <div key={user.name} className="tactical-chip group cursor-pointer">
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                  <span className="ml-3 text-[0.6875rem] font-bold tracking-[0.05rem] uppercase text-primary">{user.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-[0.625rem] font-mono text-on-surface-variant uppercase tracking-[0.1rem] mb-4">Online</h3>
            <div className="space-y-4">
              {users.filter(u => u.role === 'user').map(user => (
                <div key={user.name} className="flex items-center gap-4 group cursor-pointer p-2 hover:bg-surface-container transition-all">
                  <div className="relative">
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                    <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-tertiary"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[0.6875rem] font-bold tracking-[0.05rem] uppercase text-on-surface">{user.name}</p>
                    <p className="text-[0.625rem] text-on-surface-variant uppercase tracking-[0.05rem] truncate mt-0.5">{user.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
