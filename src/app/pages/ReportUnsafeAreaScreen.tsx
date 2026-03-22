import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Camera, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { MobileContainer } from '../components/MobileContainer';
import { BottomNavigation } from '../components/BottomNavigation';

export default function ReportUnsafeAreaScreen() {
  const navigate = useNavigate();
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    'Harassment',
    'Poor Lighting',
    'Suspicious Activity',
    'Theft',
    'Other',
  ];

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      navigate('/home');
    }, 2000);
  };

  if (submitted) {
    return (
      <MobileContainer>
        <div className="flex flex-col items-center justify-center h-full bg-[#0F172A] px-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="w-24 h-24 bg-[#22C55E] rounded-full flex items-center justify-center mb-6"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white text-2xl font-bold mb-2 text-center"
          >
            Report Submitted!
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-[#CBD5E1] text-center"
          >
            Thank you for improving community safety
          </motion.p>
        </div>
      </MobileContainer>
    );
  }

  return (
    <MobileContainer>
      <div className="flex flex-col h-full bg-[#0F172A] overflow-y-auto pb-24">
        {/* Header */}
        <div className="px-6 py-6 bg-[#1E293B] border-b border-white/10">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/home')}>
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-white text-xl font-bold">Report Unsafe Area</h1>
          </div>
        </div>

        <div className="flex-1 px-6 py-6">
          {/* Location */}
          <div className="mb-6">
            <label className="text-white text-sm mb-2 block font-semibold">Location</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#EF4444]" />
              <input
                type="text"
                defaultValue="Current Location (Auto-detected)"
                disabled
                className="w-full bg-[#1E293B] text-[#CBD5E1] rounded-xl px-12 py-3 border border-white/10"
              />
            </div>
          </div>

          {/* Category */}
          <div className="mb-6">
            <label className="text-white text-sm mb-2 block font-semibold">Category</label>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`p-3 rounded-xl transition-all ${
                    category === cat
                      ? 'bg-[#EF4444] text-white'
                      : 'bg-[#1E293B] text-[#CBD5E1] border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="text-white text-sm mb-2 block font-semibold">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what happened..."
              rows={4}
              className="w-full bg-[#1E293B] text-white rounded-xl px-4 py-3 border border-white/10 focus:border-[#EF4444] focus:outline-none resize-none"
            />
          </div>

          {/* Upload Image */}
          <div className="mb-6">
            <label className="text-white text-sm mb-2 block font-semibold">
              Upload Image (Optional)
            </label>
            <button className="w-full bg-[#1E293B] border-2 border-dashed border-white/20 rounded-xl py-8 flex flex-col items-center justify-center gap-2 hover:border-[#EF4444] transition-all">
              <Camera className="w-8 h-8 text-[#CBD5E1]" />
              <span className="text-[#CBD5E1] text-sm">Tap to upload photo</span>
            </button>
          </div>

          {/* Info */}
          <div className="bg-[#FACC15]/10 border border-[#FACC15]/30 rounded-xl p-4 mb-6">
            <p className="text-[#FACC15] text-sm">
              Your report is anonymous and helps make your community safer
            </p>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!category}
            className={`w-full rounded-xl py-4 font-semibold transition-all ${
              category
                ? 'bg-[#EF4444] text-white hover:bg-[#DC2626]'
                : 'bg-[#334155] text-[#64748B] cursor-not-allowed'
            }`}
          >
            Submit Report
          </button>
        </div>
      </div>

      <BottomNavigation />
    </MobileContainer>
  );
}
