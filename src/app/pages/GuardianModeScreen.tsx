import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Users, Clock, Share2, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { MobileContainer } from '../components/MobileContainer';

export default function GuardianModeScreen() {
  const navigate = useNavigate();
  const [selectedContact, setSelectedContact] = useState('');
  const [isTracking, setIsTracking] = useState(false);

  const contacts = [
    { id: '1', name: 'Mom', phone: '+91 98765 43210' },
    { id: '2', name: 'Dad', phone: '+91 98765 43211' },
    { id: '3', name: 'Friend - Sarah', phone: '+91 98765 43212' },
  ];

  const handleStartTracking = () => {
    setIsTracking(true);
  };

  return (
    <MobileContainer>
      <div className="flex flex-col h-full bg-[#0F172A] overflow-y-auto">
        {/* Header */}
        <div className="px-6 py-6 bg-[#1E293B] border-b border-white/10">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/home')}>
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-white text-xl font-bold">Guardian Mode</h1>
          </div>
        </div>

        {!isTracking ? (
          <div className="flex-1 px-6 py-8">
            {/* Info Card */}
            <div className="bg-gradient-to-br from-[#3B82F6]/20 to-[#2563EB]/20 rounded-2xl p-5 border border-[#3B82F6]/30 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-[#3B82F6] rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">Share Your Journey</h3>
                  <p className="text-[#CBD5E1] text-sm">
                    Let your trusted contacts track your journey in real-time
                  </p>
                </div>
              </div>
            </div>

            {/* Select Contact */}
            <div className="mb-6">
              <h3 className="text-white font-semibold mb-3">Select Guardian</h3>
              <div className="space-y-3">
                {contacts.map((contact) => (
                  <button
                    key={contact.id}
                    onClick={() => setSelectedContact(contact.id)}
                    className={`w-full text-left p-4 rounded-xl transition-all ${
                      selectedContact === contact.id
                        ? 'bg-[#3B82F6] border border-[#3B82F6]'
                        : 'bg-[#1E293B] border border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-semibold">{contact.name}</p>
                        <p className="text-[#CBD5E1] text-sm">{contact.phone}</p>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 transition-all ${
                          selectedContact === contact.id
                            ? 'border-white bg-white'
                            : 'border-white/30'
                        }`}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Estimated Time */}
            <div className="bg-[#1E293B] rounded-2xl p-5 border border-white/10 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-5 h-5 text-[#FACC15]" />
                <h3 className="text-white font-semibold">Estimated Arrival</h3>
              </div>
              <input
                type="time"
                defaultValue="20:30"
                className="w-full bg-[#0F172A] text-white rounded-xl px-4 py-3 border border-white/10 focus:border-[#3B82F6] focus:outline-none"
              />
              <p className="text-[#CBD5E1] text-xs mt-2">
                Alert will be sent if you don't arrive on time
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span className="text-[#CBD5E1]">Real-time location tracking</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span className="text-[#CBD5E1]">Alert if stopped for 5+ minutes</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span className="text-[#CBD5E1]">Emergency contact button for guardian</span>
              </div>
            </div>

            {/* Start Button */}
            <button
              onClick={handleStartTracking}
              disabled={!selectedContact}
              className={`w-full rounded-xl py-4 font-semibold transition-all ${
                selectedContact
                  ? 'bg-[#3B82F6] text-white hover:bg-[#2563EB]'
                  : 'bg-[#334155] text-[#64748B] cursor-not-allowed'
              }`}
            >
              Start Guardian Mode
            </button>
          </div>
        ) : (
          <div className="flex-1 px-6 py-8">
            {/* Active Tracking */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center mb-8"
            >
              <div className="relative mb-6">
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 w-32 h-32 rounded-full bg-[#3B82F6] -top-4 -left-4"
                />
                <div className="relative w-24 h-24 bg-[#3B82F6] rounded-full flex items-center justify-center">
                  <MapPin className="w-12 h-12 text-white" />
                </div>
              </div>
              <h2 className="text-white text-xl font-bold mb-1">Tracking Active</h2>
              <p className="text-[#CBD5E1] text-sm">Your guardian is watching over you</p>
            </motion.div>

            {/* Guardian Info */}
            <div className="bg-[#1E293B] rounded-2xl p-5 border border-white/10 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#3B82F6]/20 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#3B82F6]" />
                </div>
                <div>
                  <p className="text-white font-semibold">
                    {contacts.find((c) => c.id === selectedContact)?.name}
                  </p>
                  <p className="text-[#CBD5E1] text-sm">Guardian</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                <span className="text-[#CBD5E1]">Tracking link shared</span>
              </div>
            </div>

            {/* Journey Info */}
            <div className="bg-[#1E293B] rounded-2xl p-5 border border-white/10 mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[#CBD5E1]">Expected Arrival</span>
                <span className="text-white font-semibold">8:30 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#CBD5E1]">Time Remaining</span>
                <span className="text-[#22C55E] font-semibold">12 minutes</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button className="flex-1 bg-[#1E293B] text-white rounded-xl py-3 font-semibold border border-white/10 flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" />
                Share Link
              </button>
              <button
                onClick={() => setIsTracking(false)}
                className="flex-1 bg-[#EF4444] text-white rounded-xl py-3 font-semibold"
              >
                End Tracking
              </button>
            </div>
          </div>
        )}
      </div>
    </MobileContainer>
  );
}
