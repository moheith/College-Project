import { Link, useLocation } from 'react-router-dom';
import { Map, Users, User } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 w-full bg-[#111] border-t border-[#333] z-[9999] px-6 py-3 flex justify-between items-center safe-area-bottom pb-6">
      <Link to="/" className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-brand-teal' : 'text-gray-500'}`}>
        <Map size={24} />
        <span className="text-[10px] font-bold">MAP</span>
      </Link>

      <Link to="/community" className={`flex flex-col items-center gap-1 ${isActive('/community') ? 'text-brand-teal' : 'text-gray-500'}`}>
        <Users size={24} />
        <span className="text-[10px] font-bold">COMMUNITY</span>
      </Link>

      <Link to="/profile" className={`flex flex-col items-center gap-1 ${isActive('/profile') ? 'text-brand-teal' : 'text-gray-500'}`}>
        <User size={24} />
        <span className="text-[10px] font-bold">PROFILE</span>
      </Link>
    </nav>
  );
}
