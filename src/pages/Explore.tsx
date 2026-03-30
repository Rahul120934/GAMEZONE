import React from 'react';
import { 
  Play, 
  Eye, 
  ThumbsUp, 
  Filter, 
  ChevronDown, 
  Bookmark, 
  TrendingUp 
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

const categories = ['CLIPS', 'TUTORIALS'];
const filters = [
  { label: 'GAME', value: 'ALL GAMES' },
  { label: 'GENRE', value: 'FPS' },
  { label: 'PLATFORM', value: 'PC' },
  { label: 'DIFFICULTY', value: 'ANY' },
];

const items = [
  { id: 1, title: 'INSANE 1V5 CLUTCH IN FINAL CIRCLE', author: 'GHOSTRUNNER_99', views: '450K', likes: '12.4K', game: 'CYBERSTRIKE', type: 'clip', image: 'https://picsum.photos/seed/cs/600/400' },
  { id: 2, title: 'ADVANCED MOVEMENT MECHANICS: PART 1', author: 'SENSEI_GAMING', views: '120K', likes: '8.2K', game: 'ETHEREAL REALM', type: 'tutorial', difficulty: 'HARD', duration: '15:34 MIN', image: 'https://picsum.photos/seed/tutorial/600/400' },
  { id: 3, title: 'LEGENDARY DROP LOCATION FOUND', author: 'LOOTKING', views: '89K', likes: '4.1K', game: 'ETHEREAL REALM', type: 'clip', image: 'https://picsum.photos/seed/loot/400/600' },
  { id: 4, title: 'OPTIMIZING YOUR FPS SETTINGS FOR 2024', author: 'TECHTONIC', views: '210K', likes: '15.3K', game: 'HARDWARE', type: 'tutorial', difficulty: 'NORMAL', duration: '22:10 MIN', image: 'https://picsum.photos/seed/fps/600/400' },
  { id: 5, title: 'WORLD RECORD SPEEDRUN - SECTOR 7', author: 'SONICBLAST', views: '12K', likes: '2.1K', game: 'SPEEDRUN', type: 'clip', image: 'https://picsum.photos/seed/speed/600/400' },
];

export default function Explore() {
  return (
    <div className="flex h-full bg-surface-container-lowest">
      <div className="flex-1 overflow-y-auto custom-scrollbar p-12">
        <div className="max-w-7xl mx-auto">
          <div className="relative mb-16">
            <h1 className="font-headline text-[3.5rem] font-black tracking-[-0.02em] leading-none uppercase">
              EXPLORE
            </h1>
            <div className="absolute -bottom-4 left-0 w-24 h-1 bg-primary" />
          </div>
          
          {/* Tabs */}
          <div className="flex items-center gap-12 mb-12">
            {categories.map((cat, i) => (
              <button 
                key={cat} 
                className={cn(
                  "pb-2 text-[1.75rem] font-headline font-bold transition-all relative uppercase tracking-tight",
                  i === 0 ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
                )}
              >
                {cat}
                {i === 0 && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 right-0 h-1 bg-primary"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="flex items-center gap-4 overflow-x-auto hide-scrollbar pb-4 mb-12">
            {filters.map((f) => (
              <button key={f.label} className="flex items-center gap-3 bg-surface-container px-6 py-3 text-[0.6875rem] font-bold tracking-[0.05rem] uppercase hover:bg-surface-bright transition-all whitespace-nowrap">
                {f.label}: <span className="text-primary">{f.value}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            ))}
            <div className="h-8 w-px bg-outline-variant/15 mx-4"></div>
            <button className="flex items-center gap-3 kinetic-gradient text-on-primary-container px-6 py-3 text-[0.6875rem] font-bold tracking-[0.05rem] uppercase hover:ambient-glow-primary transition-all whitespace-nowrap">
              <Filter className="w-4 h-4" />
              FILTERS
            </button>
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {items.map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -8 }}
                className="break-inside-avoid group relative bg-surface-container overflow-hidden transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-auto object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-primary text-on-primary flex items-center justify-center shadow-2xl">
                      <Play className="w-8 h-8 fill-on-primary" />
                    </div>
                  </div>
                  <div className="absolute top-0 left-0 tactical-chip">
                    <span className="text-[0.625rem] font-bold tracking-[0.1rem] uppercase">
                      {item.game}
                    </span>
                  </div>
                  {item.type === 'tutorial' && (
                    <div className="absolute top-0 right-0 flex">
                      <div className="bg-secondary text-on-secondary font-black text-[0.625rem] px-4 py-2 uppercase tracking-tighter">
                        {item.difficulty}
                      </div>
                      <button className="bg-surface-container-highest/80 backdrop-blur-md p-2 hover:text-primary transition-colors">
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h4 className="font-headline font-bold text-[1.25rem] leading-tight tracking-tight group-hover:text-primary transition-colors uppercase">
                    {item.title}
                  </h4>
                  <p className="text-[0.6875rem] text-on-surface-variant mt-2 uppercase tracking-[0.05rem]">
                    BY <span className="text-on-surface font-bold">{item.author}</span>
                  </p>
                  <div className="flex items-center gap-6 mt-6 font-mono text-[0.625rem] text-on-surface-variant uppercase tracking-[0.05rem]">
                    <span className="flex items-center gap-2"><ThumbsUp className="w-3 h-3" /> {item.likes}</span>
                    <span className="flex items-center gap-2"><Eye className="w-3 h-3" /> {item.views}</span>
                    {item.duration && <span className="ml-auto bg-surface-container-highest px-2 py-1">{item.duration}</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Rail */}
      <aside className="w-80 bg-surface-container-low shrink-0 hidden xl:flex flex-col p-8 gap-12">
        <section>
          <div className="relative mb-8">
            <h3 className="font-headline text-[1.25rem] font-bold tracking-tight flex items-center gap-3 uppercase">
              <TrendingUp className="w-5 h-5 text-primary" />
              TRENDING GAMES
            </h3>
          </div>
          <div className="flex flex-col gap-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className={cn(
                "flex items-center gap-4 p-4 group cursor-pointer transition-all",
                i % 2 === 0 ? "bg-surface-container-lowest" : "bg-surface-container"
              )}>
                <div className="w-16 h-20 overflow-hidden bg-surface-container-highest shrink-0">
                  <img 
                    src={`https://picsum.photos/seed/game${i}/100/150`} 
                    alt="Game" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-headline font-bold text-[0.6875rem] tracking-[0.05rem] uppercase leading-tight group-hover:text-primary transition-colors">CYBERSTRIKE: 2099</p>
                  <p className="text-[0.625rem] text-on-surface-variant mt-2 font-mono uppercase tracking-[0.05rem]">124K ACTIVE</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-primary/5 p-6 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
          <h3 className="font-headline text-[0.6875rem] font-bold tracking-[0.1rem] uppercase text-primary mb-4">MISSION ALERT</h3>
          <p className="text-[0.875rem] font-body leading-relaxed text-on-surface-variant uppercase tracking-tight">
            JOIN THE <span className="text-white font-bold">NEON CUP</span> QUALIFIERS. REWARDS: <span className="text-tertiary font-bold">50,000 CREDITS</span>.
          </p>
          <button className="mt-6 w-full kinetic-gradient text-on-primary-container py-3 text-[0.6875rem] font-bold tracking-[0.1rem] uppercase hover:ambient-glow-primary transition-all">
            ENLIST NOW
          </button>
        </section>
      </aside>
    </div>
  );
}
