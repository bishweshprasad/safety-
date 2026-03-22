import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Phone, Volume2, VolumeX, X, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { MobileContainer } from '../components/MobileContainer';

export default function SOSActivatedScreen() {
  const navigate = useNavigate();
  const [sirenOn, setSirenOn] = useState(true);
  const [showPinPrompt, setShowPinPrompt] = useState(false);
  const [pin, setPin] = useState('');

  const handleStopSOS = () => {
    setShowPinPrompt(true);
  };

  const handlePinSubmit = () => {
    if (pin === '1234') {
      navigate('/home');
    }
  };

  return (
    <MobileContainer>
      <motion.div
        animate={{ backgroundColor: ['#DC2626', '#EF4444', '#DC2626'] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="flex flex-col h-full relative"
      >
        {/* Blinking alert */}
        <motion.div
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute inset-0 bg-[#DC2626]/40 pointer-events-none"
        />

        <div className="relative z-10 flex flex-col h-full px-6 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#DC2626] text-3xl font-bold">!</span>
              </div>
            </motion.div>
            <h1 className="text-white text-3xl font-bold mb-2">EMERGENCY</h1>
            <p className="text-white text-xl font-semibold">Alert Sent</p>
          </div>

          {/* Status Cards */}
          <div className="flex-1 space-y-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 rounded-full bg-[#22C55E] animate-pulse" />
                <p className="text-white font-semibold">Emergency Contacts Notified</p>
              </div>
              <p className="text-white/70 text-sm ml-6">3 contacts alerted</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-5 h-5 text-white" />
                <p className="text-white font-semibold">Live Location Sharing Active</p>
              </div>
              <p className="text-white/70 text-sm ml-8">Your location is being shared</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {sirenOn ? (
                    <Volume2 className="w-5 h-5 text-white" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-white" />
                  )}
                  <p className="text-white font-semibold">Siren</p>
                </div>
                <button
                  onClick={() => setSirenOn(!sirenOn)}
                  className={`w-14 h-7 rounded-full transition-all ${
                    sirenOn ? 'bg-white' : 'bg-white/30'
                  }`}
                >
                  <motion.div
                    animate={{ x: sirenOn ? 28 : 2 }}
                    className="w-6 h-6 bg-[#DC2626] rounded-full"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4 mt-8">
            <button className="w-full bg-white text-[#DC2626] rounded-xl py-4 font-bold flex items-center justify-center gap-2 shadow-lg">
              <Phone className="w-5 h-5" />
              Call Police
            </button>

            <button
              onClick={handleStopSOS}
              className="w-full bg-white/20 backdrop-blur-sm text-white rounded-xl py-4 font-semibold border border-white/40"
            >
              Stop SOS (PIN Required)
            </button>
          </div>
        </div>

        {/* PIN Prompt Modal */}
        {showPinPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-20 px-6"
          >
            <div className="bg-[#1E293B] rounded-2xl p-6 w-full max-w-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-bold">Enter PIN</h3>
                <button onClick={() => setShowPinPrompt(false)}>
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter 4-digit PIN"
                maxLength={4}
                className="w-full bg-[#0F172A] text-white rounded-xl px-4 py-3 border border-white/10 focus:border-[#EF4444] focus:outline-none mb-4 text-center text-2xl tracking-widest"
              />
              <button
                onClick={handlePinSubmit}
                className="w-full bg-[#EF4444] text-white rounded-xl py-3 font-semibold"
              >
                Confirm
              </button>
              <p className="text-xs text-[#CBD5E1] text-center mt-3">
                Default PIN: 1234
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </MobileContainer>
  );
}
