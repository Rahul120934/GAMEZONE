import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Compass as Explore, 
  Gamepad2, 
  Trophy, 
  Settings, 
  Search, 
  Bell, 
  Upload, 
  User
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Explore, label: 'Explore', path: '/explore' },
    { icon: Gamepad2, label: 'Library', path: '/library' },
    { icon: Trophy, label: 'Tournaments', path: '/tournaments' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="flex h-screen bg-surface-container-lowest overflow-hidden font-body">
      {/* Top Navigation */}
      <header className="fixed top-0 w-full z-50 bg-surface-container-high h-16 flex justify-between items-center px-6 shadow-lg">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-primary/20" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-primary/10" />
        <div className="flex items-center gap-12">
          <Link to="/" className="text-3xl font-black text-primary italic font-headline tracking-tighter uppercase">
            GameZone
          </Link>
          <div className="hidden lg:flex items-center bg-surface-container-lowest px-4 py-2 w-[400px] group transition-all relative">
            <Search className="w-4 h-4 text-on-surface-variant mr-3" />
            <input 
              type="text" 
              placeholder="SEARCH REALMS / CLIPS / CREATORS" 
              className="bg-transparent border-none outline-none text-[0.6875rem] tracking-[0.05rem] w-full placeholder:text-on-surface-variant uppercase font-headline"
            />
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-tertiary scale-x-0 group-focus-within:scale-x-100 transition-transform origin-left" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="hidden md:flex items-center gap-3 kinetic-gradient text-on-primary-container font-headline font-bold px-8 py-2 text-[0.6875rem] tracking-[0.05rem] uppercase hover:ambient-glow-primary transition-all active:translate-y-0.5">
            <Upload className="w-4 h-4" />
            Upload
          </button>
          
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-surface-bright transition-all relative">
              <Bell className="w-5 h-5 text-on-surface-variant" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-tertiary"></span>
            </button>
            <Link to="/profile" className="w-10 h-10 bg-surface-bright p-0.5 overflow-hidden hover:ambient-glow-secondary transition-all">
              <img 
                src="https://picsum.photos/seed/gamer/100/100" 
                alt="Avatar" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all"
                referrerPolicy="no-referrer"
              />
            </Link>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed left-0 top-16 h-[calc(100vh-64px)] z-40 bg-surface-container-low transition-all duration-200 flex flex-col py-6",
          isSidebarExpanded ? "w-64" : "w-16"
        )}
        onMouseEnter={() => setIsSidebarExpanded(true)}
        onMouseLeave={() => setIsSidebarExpanded(false)}
      >
        <nav className="flex flex-col gap-1 px-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center h-12 transition-all group relative",
                  isActive 
                    ? "text-primary bg-surface-container-high" 
                    : "text-on-surface-variant hover:bg-surface-bright hover:text-white"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                )}
                <div className="min-w-[48px] flex justify-center">
                  <item.icon className={cn("w-5 h-5", isActive && "text-primary")} />
                </div>
                <AnimatePresence>
                  {isSidebarExpanded && (
                    <motion.span 
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      className="ml-2 font-headline font-bold text-[0.6875rem] tracking-[0.1rem] uppercase whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto px-2">
          <button className="flex items-center h-12 w-full text-on-surface-variant hover:bg-surface-bright hover:text-white transition-all group">
            <div className="min-w-[48px] flex justify-center">
              <Settings className="w-5 h-5" />
            </div>
            {isSidebarExpanded && (
              <span className="ml-2 font-headline font-bold text-[0.6875rem] tracking-[0.1rem] uppercase">Settings</span>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 mt-16 transition-all duration-200 overflow-hidden",
        isSidebarExpanded ? "ml-64" : "ml-16"
      )}>
        {children}
      </main>
    </div>
  );
}
