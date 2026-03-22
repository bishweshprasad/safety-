import { Home, Map, FileText, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

export function BottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Map, label: 'Map', path: '/nearby-safe-places' },
    { icon: FileText, label: 'Reports', path: '/report-unsafe-area' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-[#1E293B] border-t border-white/10 px-4 py-3 flex justify-around items-center z-10">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center gap-1 transition-all"
          >
            <Icon 
              className={`w-6 h-6 ${isActive ? 'text-[#EF4444]' : 'text-[#CBD5E1]'}`}
            />
            <span className={`text-[11px] ${isActive ? 'text-[#EF4444]' : 'text-[#CBD5E1]'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
