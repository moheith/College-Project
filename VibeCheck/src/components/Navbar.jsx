import { Link, useLocation } from 'react-router-dom';
import { Map, Users, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 w-full bg-[#0a0a0a]/90 backdrop-blur-lg border-t border-white/10 z-[9999] px-8 py-4 pb-safe flex justify-between items-center shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      {[
        { path: '/', icon: Map, label: 'MAP' },
        { path: '/community', icon: Users, label: 'COMMUNITY' },
        { path: '/profile', icon: User, label: 'PROFILE' }
      ].map(({ path, icon: Icon, label }) => {
        const active = isActive(path);
        return (
          <Link key={path} to={path} className="relative flex flex-col items-center gap-1 group w-16">
            <Icon
              size={24}
              className={`transition-all duration-300 ${active ? 'text-brand-teal scale-110 drop-shadow-[0_0_8px_rgba(3,218,198,0.5)]' : 'text-gray-500 group-hover:text-gray-300'}`}
            />
            <span className={`text-[10px] font-bold tracking-wider transition-colors duration-300 ${active ? 'text-brand-teal' : 'text-gray-500'}`}>
              {label}
            </span>
            {active && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute -top-4 w-8 h-1 bg-brand-teal rounded-b-full shadow-[0_0_10px_rgba(3,218,198,0.8)]"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
