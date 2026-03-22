import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MapPin, Navigation, AlertCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { MobileContainer } from '../components/MobileContainer';

export default function SafeRouteScreen() {
  const navigate = useNavigate();
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [showRoutes, setShowRoutes] = useState(false);

  const handleFindRoute = () => {
    setShowRoutes(true);
  };

  return (
    <MobileContainer>
      <div className="flex flex-col h-full bg-[#0F172A]">
        {/* Header */}
        <div className="px-6 py-6 bg-[#1E293B] border-b border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={() => navigate('/home')}>
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-white text-xl font-bold">Safe Route</h1>
          </div>

          {/* Input Fields */}
          <div className="space-y-3">
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#22C55E]" />
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Your current location"
                className="w-full bg-[#0F172A] text-white rounded-xl px-12 py-3 border border-white/10 focus:border-[#EF4444] focus:outline-none"
              />
            </div>
            <div className="relative">
              <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#EF4444]" />
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where to?"
                className="w-full bg-[#0F172A] text-white rounded-xl px-12 py-3 border border-white/10 focus:border-[#EF4444] focus:outline-none"
              />
            </div>
            <button
              onClick={handleFindRoute}
              className="w-full bg-[#EF4444] text-white rounded-xl py-3 font-semibold hover:bg-[#DC2626] transition-all"
            >
              Find Safe Route
            </button>
          </div>
        </div>

        {/* Map View */}
        <div className="flex-1 relative bg-gradient-to-br from-[#1E293B] to-[#0F172A] overflow-hidden">
          {!showRoutes ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-[#CBD5E1]">Enter destination to see routes</p>
            </div>
          ) : (
            <>
              {/* Mock Map with Routes */}
              <div className="absolute inset-0 p-4">
                {/* Grid pattern for map effect */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                    backgroundSize: '50px 50px'
                  }}
                />

                {/* Routes */}
                <motion.div
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5 }}
                  className="absolute top-1/4 left-12 right-12 h-64"
                >
                  {/* Safe Route (Green) */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1 }}
                    className="h-2 bg-[#22C55E] rounded-full mb-8 shadow-lg shadow-[#22C55E]/50"
                    style={{ transformOrigin: 'left' }}
                  />
                  
                  {/* Moderate Route (Yellow) */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="h-2 bg-[#FACC15] rounded-full mb-8 shadow-lg shadow-[#FACC15]/50"
                    style={{ transformOrigin: 'left' }}
                  />
                  
                  {/* Danger Zones */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute top-20 right-8 w-16 h-16 bg-[#DC2626]/30 rounded-full border-2 border-[#DC2626]"
                  />
                </motion.div>

                {/* Legend */}
                <div className="absolute top-4 right-4 bg-[#1E293B]/90 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-[#22C55E] rounded-full" />
                    <span className="text-white text-xs">Safest</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-[#FACC15] rounded-full" />
                    <span className="text-white text-xs">Moderate</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#DC2626] rounded-full" />
                    <span className="text-white text-xs">High Risk</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Bottom Card */}
        {showRoutes && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-0 left-0 right-0 bg-[#1E293B] rounded-t-3xl p-6 border-t border-white/10"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 bg-[#22C55E] rounded-full" />
                  <h3 className="text-white font-bold">Recommended Route</h3>
                </div>
                <p className="text-[#CBD5E1] text-sm">Via Main Street</p>
              </div>
              <div className="text-right">
                <p className="text-white text-2xl font-bold">78%</p>
                <p className="text-[#CBD5E1] text-xs">Safe</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span className="text-[#CBD5E1]">Crime History: Low</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span className="text-[#CBD5E1]">Well Lit Area</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <AlertCircle className="w-4 h-4 text-[#FACC15]" />
                <span className="text-[#CBD5E1]">Low Crowd Density</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <AlertCircle className="w-4 h-4 text-[#FACC15]" />
                <span className="text-[#CBD5E1]">Night Travel</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => navigate('/ai-risk-analysis')}
                className="flex-1 bg-[#0F172A] text-white rounded-xl py-3 font-semibold border border-white/10"
              >
                View Risk Analysis
              </button>
              <button className="flex-1 bg-[#22C55E] text-white rounded-xl py-3 font-semibold">
                Start Journey
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </MobileContainer>
  );
}
