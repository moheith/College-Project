import { Link, useLocation } from 'react-router-dom';
import { Map, LayoutGrid, User } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] px-6 safe-area-bottom">
      <nav className="bg-white/80 backdrop-blur-xl border border-zinc-200/80 px-2 py-2 rounded-2xl flex items-center gap-2 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
        {[
          { path: '/map', icon: Map, label: 'Radar' },
          { path: '/community', icon: LayoutGrid, label: 'Feed' },
          { path: '/profile', icon: User, label: 'Profile' }
        ].map(({ path, icon: Icon, label }) => {
          const active = isActive(path);
          return (
            <Link
              key={path}
              to={path}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200 ${
                active
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
            >
              <Icon size={18} strokeWidth={active ? 2.5 : 2} />
              {active && (
                <span className="text-sm font-semibold tracking-tight">
                  {label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
