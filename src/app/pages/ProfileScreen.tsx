import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, User, Phone, UserPlus, Lock, Bell, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { MobileContainer } from '../components/MobileContainer';
import { BottomNavigation } from '../components/BottomNavigation';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const [autoSOS, setAutoSOS] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const emergencyContacts = [
    { id: '1', name: 'Mom', phone: '+91 98765 43210' },
    { id: '2', name: 'Dad', phone: '+91 98765 43211' },
    { id: '3', name: 'Friend - Sarah', phone: '+91 98765 43212' },
  ];

  return (
    <MobileContainer>
      <div className="flex flex-col h-full bg-[#0F172A] overflow-y-auto pb-24">
        {/* Header */}
        <div className="px-6 py-6 bg-gradient-to-b from-[#1E293B] to-transparent border-b border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => navigate('/home')}>
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-white text-xl font-bold">Profile</h1>
          </div>

          {/* Profile Info */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-white text-xl font-bold">Paras</h2>
              <p className="text-[#CBD5E1] text-sm">+91 98765 43210</p>
            </div>
          </div>
        </div>

        <div className="flex-1 px-6 py-6">
          {/* Personal Info */}
          <div className="mb-6">
            <h3 className="text-white font-semibold mb-3">Personal Information</h3>
            <div className="space-y-3">
              <div className="bg-[#1E293B] rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-[#CBD5E1]" />
                  <div>
                    <p className="text-[#CBD5E1] text-xs">Name</p>
                    <p className="text-white">Paras</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#1E293B] rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#CBD5E1]" />
                  <div>
                    <p className="text-[#CBD5E1] text-xs">Phone Number</p>
                    <p className="text-white">+91 98765 43210</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-white font-semibold">Emergency Contacts</h3>
              <button className="text-[#EF4444] text-sm font-semibold flex items-center gap-1">
                <UserPlus className="w-4 h-4" />
                Add
              </button>
            </div>
            <div className="space-y-3">
              {emergencyContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="bg-[#1E293B] rounded-xl p-4 border border-white/10 flex items-center justify-between"
                >
                  <div>
                    <p className="text-white font-semibold">{contact.name}</p>
                    <p className="text-[#CBD5E1] text-sm">{contact.phone}</p>
                  </div>
                  <button className="text-[#EF4444] text-sm">Remove</button>
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="mb-6">
            <h3 className="text-white font-semibold mb-3">Security</h3>
            <button className="w-full bg-[#1E293B] rounded-xl p-4 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-[#CBD5E1]" />
                <span className="text-white">Change PIN</span>
              </div>
              <span className="text-[#CBD5E1]">›</span>
            </button>
          </div>

          {/* Settings */}
          <div className="mb-6">
            <h3 className="text-white font-semibold mb-3">Settings</h3>
            <div className="space-y-3">
              {/* Auto-SOS Toggle */}
              <div className="bg-[#1E293B] rounded-xl p-4 border border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-[#CBD5E1]" />
                    <div>
                      <p className="text-white font-semibold">Enable Auto-SOS</p>
                      <p className="text-[#CBD5E1] text-xs">
                        Activate SOS if phone detects fall
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setAutoSOS(!autoSOS)}
                    className={`w-14 h-7 rounded-full transition-all ${
                      autoSOS ? 'bg-[#EF4444]' : 'bg-[#334155]'
                    }`}
                  >
                    <motion.div
                      animate={{ x: autoSOS ? 28 : 2 }}
                      className="w-6 h-6 bg-white rounded-full"
                    />
                  </button>
                </div>
              </div>

              {/* Dark Mode Toggle */}
              <div className="bg-[#1E293B] rounded-xl p-4 border border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {darkMode ? (
                      <Moon className="w-5 h-5 text-[#CBD5E1]" />
                    ) : (
                      <Sun className="w-5 h-5 text-[#CBD5E1]" />
                    )}
                    <div>
                      <p className="text-white font-semibold">Dark Mode</p>
                      <p className="text-[#CBD5E1] text-xs">Better for night usage</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`w-14 h-7 rounded-full transition-all ${
                      darkMode ? 'bg-[#EF4444]' : 'bg-[#334155]'
                    }`}
                  >
                    <motion.div
                      animate={{ x: darkMode ? 28 : 2 }}
                      className="w-6 h-6 bg-white rounded-full"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Logout */}
          <button className="w-full bg-[#1E293B] text-[#EF4444] rounded-xl py-4 font-semibold border border-[#EF4444]/30 hover:bg-[#EF4444]/10 transition-all">
            Logout
          </button>
        </div>
      </div>

      <BottomNavigation />
    </MobileContainer>
  );
}
