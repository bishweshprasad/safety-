import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Navigation, Eye, AlertTriangle, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { MobileContainer } from '../components/MobileContainer';
import { BottomNavigation } from '../components/BottomNavigation';
import { SafetyBadge } from '../components/SafetyBadge';

export default function HomeDashboard() {
  const navigate = useNavigate();
  const [sosPressed, setSOSPressed] = useState(false);
  const [pressTimer, setPressTimer] = useState<NodeJS.Timeout | null>(null);

  const handleSOSPress = () => {
    const timer = setTimeout(() => {
      navigate('/sos-activated');
    }, 3000);
    setPressTimer(timer);
    setSOSPressed(true);
  };

  const handleSOSRelease = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      setPressTimer(null);
    }
    setSOSPressed(false);
  };

  const quickActions = [
    {
      icon: Navigation,
      label: 'Start Safe Journey',
      color: 'from-[#22C55E] to-[#16A34A]',
      path: '/safe-route',
    },
    {
      icon: Eye,
      label: 'Guardian Mode',
      color: 'from-[#3B82F6] to-[#2563EB]',
      path: '/guardian-mode',
    },
    {
      icon: AlertTriangle,
      label: 'Report Unsafe Area',
      color: 'from-[#FACC15] to-[#EAB308]',
      path: '/report-unsafe-area',
    },
    {
      icon: MapPin,
      label: 'Nearby Safe Places',
      color: 'from-[#8B5CF6] to-[#7C3AED]',
      path: '/nearby-safe-places',
    },
  ];

  return (
    <MobileContainer>
      <div className="flex flex-col h-full bg-[#0F172A] overflow-y-auto pb-24">
        {/* Header */}
        <div className="px-6 pt-8 pb-6 bg-gradient-to-b from-[#1E293B] to-transparent">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[#CBD5E1] text-sm">Good Evening,</p>
              <h2 className="text-white text-2xl font-bold">Paras</h2>
            </div>
            <SafetyBadge status="safe" />
          </div>
        </div>

        {/* SOS Button */}
        <div className="flex flex-col items-center justify-center py-8 px-6">
          <motion.button
            onMouseDown={handleSOSPress}
            onMouseUp={handleSOSRelease}
            onTouchStart={handleSOSPress}
            onTouchEnd={handleSOSRelease}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            {/* Pulsing rings */}
            {!sosPressed && (
              <>
                <motion.div
                  animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 w-48 h-48 rounded-full bg-[#EF4444] -top-6 -left-6"
                />
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  className="absolute inset-0 w-48 h-48 rounded-full bg-[#EF4444] -top-6 -left-6"
                />
              </>
            )}

            {/* SOS Button */}
            <motion.div
              animate={sosPressed ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.3, repeat: sosPressed ? Infinity : 0 }}
              className={`relative w-36 h-36 rounded-full flex items-center justify-center shadow-2xl ${
                sosPressed ? 'bg-[#DC2626]' : 'bg-[#EF4444]'
              }`}
            >
              <span className="text-white text-4xl font-bold">SOS</span>
            </motion.div>
          </motion.button>

          <p className="text-[#CBD5E1] text-sm mt-4 text-center px-8">
            Press for 3 seconds to activate emergency mode
          </p>

          {sosPressed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-[#EF4444] text-sm font-semibold"
            >
              Hold to activate...
            </motion.div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="px-6 py-4">
          <h3 className="text-white text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => navigate(action.path)}
                  className={`bg-gradient-to-br ${action.color} p-4 rounded-2xl shadow-lg hover:scale-105 transition-transform`}
                >
                  <Icon className="w-8 h-8 text-white mb-2" />
                  <p className="text-white text-sm font-semibold text-left">{action.label}</p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="px-6 py-4">
          <h3 className="text-white text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="bg-[#1E293B] rounded-2xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <p className="text-white text-sm">Safe journey completed</p>
            </div>
            <p className="text-[#CBD5E1] text-xs ml-5">Today at 2:30 PM</p>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </MobileContainer>
  );
}
