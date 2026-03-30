import React from 'react';
import { 
  MessageSquare, 
  UserPlus, 
  Play, 
  Eye, 
  Heart, 
  Film, 
  GraduationCap, 
  ThumbsUp 
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

const stats = [
  { label: 'CLIPS', value: '1.2K' },
  { label: 'TUTORIALS', value: '48' },
  { label: 'FOLLOWERS', value: '12.4K' },
  { label: 'FOLLOWING', value: '842' },
];

const interests = ['VALORANT', 'APEX LEGENDS', 'CYBERPUNK 2077', 'TEKKEN 8'];

export default function Profile() {
  return (
    <div className="h-full overflow-y-auto custom-scrollbar bg-surface-container-lowest">
      <div className="max-w-6xl mx-auto px-12 py-12">
        {/* User Profile Header */}
        <div className="bg-surface-container overflow-hidden mb-12 relative">
          {/* Banner Image */}
          <div className="h-80 w-full relative">
            <img 
              src="https://picsum.photos/seed/banner/1920/1080" 
              alt="Banner" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/40 to-transparent"></div>
          </div>
          
          <div className="px-12 pb-12 relative">
            {/* Avatar and Actions Row */}
            <div className="flex justify-between items-start -mt-24 relative z-10">
              <div className="flex items-end gap-8">
                <div className="p-2 bg-surface-container">
                  <div className="w-48 h-48 overflow-hidden border-8 border-surface-container shadow-2xl">
                    <img 
                      src="https://picsum.photos/seed/cyber/400/400" 
                      alt="Avatar" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <h1 className="text-[3.5rem] font-black font-headline tracking-[-0.02em] leading-none text-white uppercase">CYBER_VOID</h1>
                  <p className="text-primary font-mono text-[0.875rem] mt-2 uppercase tracking-[0.1rem]">@THE_KINETIC_VOID</p>
                </div>
              </div>
              <div className="flex gap-4 pt-28">
                <button className="flex items-center gap-3 bg-surface-container-highest hover:bg-surface-bright text-white px-8 py-4 text-[0.6875rem] font-headline font-bold uppercase tracking-[0.1rem] transition-all">
                  <MessageSquare className="w-5 h-5" />
                  MESSAGE
                </button>
                <button className="flex items-center gap-3 kinetic-gradient text-on-primary-container px-10 py-4 text-[0.6875rem] font-headline font-black uppercase tracking-[0.1rem] hover:ambient-glow-primary transition-all">
                  <UserPlus className="w-5 h-5" />
                  FOLLOW
                </button>
              </div>
            </div>

            {/* Bio & Interests */}
            <div className="mt-12 flex flex-col lg:flex-row gap-16">
              <div className="flex-1">
                <div className="relative p-8 bg-surface-container-low">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary" />
                  <p className="text-on-surface-variant font-body text-[1.125rem] leading-relaxed max-w-3xl uppercase tracking-tight">
                    COMPETITIVE FPS SPECIALIST AND TUTORIAL CREATOR. EXPLORING THE KINETIC DEPTHS OF THE VOID ONE FRAME AT A TIME. FOUNDER OF THE <span className="text-secondary font-bold">NEON_PULSE</span> TOURNAMENT SERIES.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 mt-8">
                  {interests.map(tag => (
                    <div key={tag} className="tactical-chip">
                      <span className="text-[0.625rem] font-bold tracking-[0.1rem] uppercase">
                        {tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-1 shrink-0">
                {stats.map((stat, i) => (
                  <div key={stat.label} className={cn(
                    "p-8 text-center min-w-[140px] transition-all",
                    i % 2 === 0 ? "bg-surface-container-high" : "bg-surface-container-highest"
                  )}>
                    <div className="text-[2rem] font-black font-headline text-white leading-none uppercase tracking-tighter">{stat.value}</div>
                    <div className="text-[0.625rem] uppercase tracking-[0.15rem] text-on-surface-variant font-mono mt-3">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="flex gap-1 mb-12 bg-surface-container p-1 w-fit">
          <button className="px-10 py-4 bg-surface-container-highest text-primary font-headline font-bold text-[0.875rem] uppercase tracking-[0.1rem] flex items-center gap-3 transition-all">
            <Film className="w-5 h-5 fill-primary" />
            CLIPS
          </button>
          <button className="px-10 py-4 text-on-surface-variant hover:text-white font-headline font-bold text-[0.875rem] uppercase tracking-[0.1rem] flex items-center gap-3 transition-all">
            <GraduationCap className="w-5 h-5" />
            TUTORIALS
          </button>
          <button className="px-10 py-4 text-on-surface-variant hover:text-white font-headline font-bold text-[0.875rem] uppercase tracking-[0.1rem] flex items-center gap-3 transition-all">
            <Heart className="w-5 h-5" />
            LIKED
          </button>
        </div>

        {/* Bento Content Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
          {/* Main Highlight */}
          <div className="col-span-2 row-span-2 relative group cursor-pointer overflow-hidden bg-surface-container">
            <img 
              src="https://picsum.photos/seed/highlight/1200/800" 
              alt="Highlight" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute bottom-10 left-10 right-10">
              <div className="tactical-chip w-fit mb-4">
                <span className="text-[0.625rem] font-bold tracking-[0.1rem] uppercase">TRENDING</span>
              </div>
              <h3 className="text-[2.5rem] font-black font-headline leading-none text-white uppercase tracking-tight">INSANE QUAD-FEED CLUTCH IN NEON DISTRICT</h3>
              <div className="flex items-center gap-8 mt-6 text-on-surface-variant font-mono text-[0.6875rem] uppercase tracking-[0.1rem]">
                <span className="flex items-center gap-2"><Eye className="w-4 h-4" /> 42.1K</span>
                <span className="flex items-center gap-2"><ThumbsUp className="w-4 h-4" /> 8.4K</span>
              </div>
            </div>
          </div>

          {/* Regular Cards */}
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="aspect-square relative group cursor-pointer overflow-hidden bg-surface-container">
              <img 
                src={`https://picsum.photos/seed/clip${i}/400/400`} 
                alt="Clip" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="font-headline font-bold text-[0.875rem] text-white uppercase tracking-[0.05rem]">STEALTH RUN MASTERY</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
