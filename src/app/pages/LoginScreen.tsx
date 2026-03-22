import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Shield, Phone, UserPlus, ArrowRight } from 'lucide-react';
import { MobileContainer } from '../components/MobileContainer';

export default function LoginScreen() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [emergencyContact, setEmergencyContact] = useState('');

  const handleContinue = () => {
    if (!showOTP) {
      setShowOTP(true);
    } else {
      navigate('/home');
    }
  };

  return (
    <MobileContainer>
      <div className="flex flex-col h-full bg-[#0F172A] px-6 py-8">
        {/* Logo */}
        <div className="flex flex-col items-center mb-12 mt-8">
          <div className="w-20 h-20 bg-[#EF4444] rounded-full flex items-center justify-center mb-4 shadow-lg">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Welcome to SafePath AI</h1>
          <p className="text-[#CBD5E1] text-sm mt-2">Your Smart Travel Guardian</p>
        </div>

        {/* Form */}
        <div className="flex-1">
          <div className="mb-6">
            <label className="text-white text-sm mb-2 block">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#CBD5E1]" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                className="w-full bg-[#1E293B] text-white rounded-xl px-12 py-4 border border-white/10 focus:border-[#EF4444] focus:outline-none transition-all"
              />
            </div>
          </div>

          {showOTP && (
            <div className="mb-6">
              <label className="text-white text-sm mb-2 block">Enter OTP</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-full bg-[#1E293B] text-white rounded-xl px-4 py-4 border border-white/10 focus:border-[#EF4444] focus:outline-none transition-all text-center text-2xl tracking-widest"
              />
            </div>
          )}

          <div className="mb-6">
            <label className="text-white text-sm mb-2 block">Emergency Contact (Required)</label>
            <div className="relative">
              <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#CBD5E1]" />
              <input
                type="tel"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                placeholder="Add emergency contact"
                className="w-full bg-[#1E293B] text-white rounded-xl px-12 py-4 border border-white/10 focus:border-[#EF4444] focus:outline-none transition-all"
              />
            </div>
            <button className="text-[#EF4444] text-sm mt-2">+ Add More Contacts</button>
          </div>

          <button
            onClick={handleContinue}
            className="w-full bg-[#EF4444] text-white rounded-xl py-4 font-semibold flex items-center justify-center gap-2 hover:bg-[#DC2626] transition-all shadow-lg"
          >
            Continue
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => navigate('/home')}
            className="w-full text-[#CBD5E1] py-3 mt-4 text-sm"
          >
            Skip for Demo
          </button>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-[#CBD5E1] mt-4">
          By continuing, you agree to our Terms & Privacy Policy
        </div>
      </div>
    </MobileContainer>
  );
}
