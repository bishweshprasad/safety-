import { useNavigate } from 'react-router';
import { ArrowLeft, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { MobileContainer } from '../components/MobileContainer';
import { CircularProgress } from '../components/CircularProgress';

export default function AIRiskAnalysisScreen() {
  const navigate = useNavigate();

  const factors = [
    { icon: CheckCircle, label: 'Crime History Low', status: 'safe', color: '#22C55E' },
    { icon: CheckCircle, label: 'Well Lit Area', status: 'safe', color: '#22C55E' },
    { icon: AlertCircle, label: 'Low Crowd Density', status: 'warning', color: '#FACC15' },
    { icon: AlertCircle, label: 'Night Travel', status: 'warning', color: '#FACC15' },
  ];

  return (
    <MobileContainer>
      <div className="flex flex-col h-full bg-[#0F172A] overflow-y-auto">
        {/* Header */}
        <div className="px-6 py-6 bg-[#1E293B] border-b border-white/10">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/safe-route')}>
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-white text-xl font-bold">AI Risk Analysis</h1>
          </div>
        </div>

        <div className="flex-1 px-6 py-8">
          {/* Risk Score Meter */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center mb-8"
          >
            <CircularProgress percentage={78} size={220} strokeWidth={16} />
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center mt-6"
            >
              <h2 className="text-white text-2xl font-bold mb-1">Moderately Safe</h2>
              <p className="text-[#CBD5E1] text-sm">Analyzed based on real-time data</p>
            </motion.div>
          </motion.div>

          {/* AI Analysis Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-br from-[#1E293B] to-[#334155] rounded-2xl p-5 border border-white/10 mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#22C55E]" />
              <h3 className="text-white font-bold">Safety Factors</h3>
            </div>
            
            <div className="space-y-3">
              {factors.map((factor, index) => {
                const Icon = factor.icon;
                return (
                  <motion.div
                    key={factor.label}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="flex items-center gap-3 bg-[#0F172A]/50 rounded-xl p-3"
                  >
                    <Icon className="w-5 h-5" style={{ color: factor.color }} />
                    <span className="text-white text-sm">{factor.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Recommendations */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="bg-[#1E293B] rounded-2xl p-5 border border-white/10 mb-6"
          >
            <h3 className="text-white font-bold mb-3">AI Recommendations</h3>
            <div className="space-y-2">
              <div className="flex gap-2">
                <span className="text-[#EF4444] mt-1">•</span>
                <p className="text-[#CBD5E1] text-sm">Avoid XYZ Street after 9 PM</p>
              </div>
              <div className="flex gap-2">
                <span className="text-[#22C55E] mt-1">•</span>
                <p className="text-[#CBD5E1] text-sm">Choose main road for better safety</p>
              </div>
              <div className="flex gap-2">
                <span className="text-[#FACC15] mt-1">•</span>
                <p className="text-[#CBD5E1] text-sm">Consider enabling Guardian Mode</p>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <div className="flex gap-3 pb-6">
            <button
              onClick={() => navigate('/safe-route')}
              className="flex-1 bg-[#1E293B] text-white rounded-xl py-3 font-semibold border border-white/10"
            >
              Choose Alternative
            </button>
            <button
              onClick={() => navigate('/home')}
              className="flex-1 bg-[#22C55E] text-white rounded-xl py-3 font-semibold"
            >
              Proceed Anyway
            </button>
          </div>
        </div>
      </div>
    </MobileContainer>
  );
}
