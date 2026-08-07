import { Link, useLocation } from 'react-router-dom';
import { Map, Users, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 w-full bg-[#050505]/80 backdrop-blur-2xl border-t border-white/5 z-[9999] px-8 py-5 pb-safe flex justify-between items-center shadow-[0_-15px_40px_rgba(0,0,0,0.8)]">
      {[
        { path: '/map', icon: Map, label: 'RADAR' },
        { path: '/community', icon: Users, label: 'IMPACT' },
        { path: '/profile', icon: User, label: 'NEXUS' }
      ].map(({ path, icon: Icon, label }) => {
        const active = isActive(path);
        return (
          <Link key={path} to={path} className="relative flex flex-col items-center gap-1.5 group w-16">
            <div className="relative">
              <Icon
                size={26}
                className={`transition-all duration-500 ${active ? 'text-brand-teal scale-110 drop-shadow-[0_0_12px_rgba(3,218,198,0.8)]' : 'text-gray-600 group-hover:text-gray-400'}`}
              />
              {active && (
                <div className="absolute inset-0 bg-brand-teal/20 blur-md rounded-full scale-150 animate-pulse"></div>
              )}
            </div>

            <span className={`text-[9px] font-black tracking-widest transition-colors duration-500 ${active ? 'text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]' : 'text-gray-600'}`}>
              {label}
            </span>

            {active && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute -top-6 w-12 h-1 bg-gradient-to-r from-transparent via-brand-teal to-transparent shadow-[0_0_15px_rgba(3,218,198,1)]"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
