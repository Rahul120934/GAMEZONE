import React from 'react';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  UserPlus, 
  TrendingUp, 
  Music2, 
  Eye 
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

const feedItems = [
  { id: 1, user: 'NEONRIDER_99', time: '2 HOURS AGO', text: "CLEANEST DRIFT IN NIGHT CITY HISTORY? 🏎️⚡️", game: 'CYBER_PUNK 2077', likes: '42.8K', comments: '1.2K', shares: '856', avatar: 'https://picsum.photos/seed/nr/100/100', video: 'https://picsum.photos/seed/drift/1080/1920' },
  { id: 2, user: 'ZENITHCLUTCH', time: '5 HOURS AGO', text: "1V5 CLUTCH IN RADIANT LOBBIES! 🏆", game: 'VALORANT', likes: '105K', comments: '4.8K', shares: '2.1K', avatar: 'https://picsum.photos/seed/zc/100/100', video: 'https://picsum.photos/seed/clutch/1080/1920' },
];

export default function Feed() {
  return (
    <div className="flex h-full bg-surface-container-lowest">
      <div className="flex-1 overflow-y-auto custom-scrollbar max-w-2xl mx-auto py-12 px-4">
        {feedItems.map((item) => (
          <section key={item.id} className="relative w-full mb-16">
            <div className="relative w-full aspect-[9/16] bg-surface-container overflow-hidden group">
              <img 
                src={item.video} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                alt="Feed" 
                referrerPolicy="no-referrer"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>
              
              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 p-10 w-full">
                <div className="flex flex-col gap-4">
                  <div className="tactical-chip w-fit">
                    <span className="text-[0.625rem] font-bold tracking-[0.1rem] uppercase">
                      {item.game}
                    </span>
                  </div>
                  <h2 className="text-[2rem] font-headline font-black text-white tracking-tight leading-none uppercase">
                    {item.text}
                  </h2>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="w-12 h-12 bg-surface-container-highest shrink-0">
                      <img 
                        src={item.avatar} 
                        alt="Avatar" 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-headline font-bold text-[0.875rem] uppercase tracking-[0.05rem] truncate">{item.user}</p>
                      <p className="text-on-surface-variant text-[0.625rem] font-mono uppercase tracking-[0.05rem] mt-1">{item.time}</p>
                    </div>
                    <button className="px-6 py-2 kinetic-gradient text-on-primary-container text-[0.6875rem] font-bold uppercase tracking-[0.1rem] hover:ambient-glow-primary transition-all">
                      FOLLOW
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Interaction Stack */}
              <div className="absolute right-6 bottom-24 flex flex-col gap-8 items-center">
                <div className="flex flex-col items-center gap-2 group/btn">
                  <button className="w-16 h-16 bg-surface-bright/20 backdrop-blur-xl flex items-center justify-center text-white hover:text-primary hover:bg-primary/20 transition-all duration-300">
                    <Heart className="w-8 h-8 group-hover/btn:fill-primary" />
                  </button>
                  <span className="text-[0.6875rem] font-mono font-bold text-white uppercase tracking-[0.05rem]">{item.likes}</span>
                </div>
                <div className="flex flex-col items-center gap-2 group/btn">
                  <button className="w-16 h-16 bg-surface-bright/20 backdrop-blur-xl flex items-center justify-center text-white hover:text-secondary hover:bg-secondary/20 transition-all duration-300">
                    <MessageCircle className="w-8 h-8" />
                  </button>
                  <span className="text-[0.6875rem] font-mono font-bold text-white uppercase tracking-[0.05rem]">{item.comments}</span>
                </div>
                <div className="flex flex-col items-center gap-2 group/btn">
                  <button className="w-16 h-16 bg-surface-bright/20 backdrop-blur-xl flex items-center justify-center text-white hover:text-tertiary hover:bg-tertiary/20 transition-all duration-300">
                    <Share2 className="w-8 h-8" />
                  </button>
                  <span className="text-[0.6875rem] font-mono font-bold text-white uppercase tracking-[0.05rem]">{item.shares}</span>
                </div>
                <button className="w-14 h-14 bg-surface-container-highest flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                  <Music2 className="w-7 h-7 text-primary relative z-10" />
                </button>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Right Rail */}
      <aside className="w-80 bg-surface-container-low shrink-0 hidden xl:flex flex-col gap-12 p-8 overflow-y-auto custom-scrollbar">
        <div>
          <h3 className="font-headline font-bold text-[0.6875rem] tracking-[0.1rem] uppercase text-primary mb-6 flex items-center gap-3">
            <TrendingUp className="w-4 h-4" />
            TRENDING GAMES
          </h3>
          <div className="flex flex-col gap-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className={cn(
                "flex items-center gap-4 p-4 group cursor-pointer transition-all",
                i % 2 === 0 ? "bg-surface-container-lowest" : "bg-surface-container"
              )}>
                <div className="w-14 h-18 overflow-hidden bg-surface-container-highest shrink-0">
                  <img 
                    src={`https://picsum.photos/seed/game${i+10}/100/150`} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" 
                    alt="Game" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-headline font-bold text-[0.6875rem] tracking-[0.05rem] uppercase leading-tight group-hover:text-primary transition-colors">ELDEN RING: DLC</p>
                  <p className="text-[0.625rem] text-on-surface-variant font-mono uppercase tracking-[0.05rem] mt-2">1.2M CLIPS</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-headline font-bold text-[0.6875rem] tracking-[0.1rem] uppercase text-secondary mb-6 flex items-center gap-3">
            <UserPlus className="w-4 h-4" />
            SUGGESTED CREATORS
          </h3>
          <div className="flex flex-col gap-1">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={cn(
                "flex items-center justify-between p-4 transition-all",
                i % 2 === 0 ? "bg-surface-container-lowest" : "bg-surface-container"
              )}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-surface-container-highest overflow-hidden relative">
                    <img src={`https://picsum.photos/seed/user${i+20}/100/100`} alt="User" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="font-headline font-bold text-[0.6875rem] tracking-[0.05rem] uppercase">SHADOWOPS</p>
                    <p className="text-[0.625rem] text-secondary font-mono flex items-center gap-2 mt-1 uppercase tracking-[0.05rem]">
                      <span className="w-1.5 h-1.5 bg-secondary animate-pulse"></span>
                      LIVE
                    </p>
                  </div>
                </div>
                <button className="text-primary text-[0.625rem] font-bold uppercase tracking-[0.1rem] hover:text-white transition-colors">FOLLOW</button>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
