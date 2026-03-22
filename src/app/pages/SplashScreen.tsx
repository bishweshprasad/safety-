import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Shield, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { MobileContainer } from '../components/MobileContainer';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <MobileContainer>
      <div className="flex flex-col items-center justify-center h-full bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mb-8"
        >
          {/* Pulsing rings */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 w-32 h-32 rounded-full bg-[#EF4444]/30 -top-4 -left-4"
          />
          
          {/* Logo */}
          <div className="relative w-24 h-24 bg-[#EF4444] rounded-full flex items-center justify-center shadow-2xl">
            <Shield className="w-12 h-12 text-white absolute" />
            <MapPin className="w-8 h-8 text-white absolute" />
            <motion.div
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute w-12 h-0.5 bg-white"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-white mb-2">SafePath AI</h1>
          <p className="text-[#CBD5E1] text-lg">"Your Smart Travel Guardian"</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-12"
        >
          <div className="flex gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
              className="w-2 h-2 rounded-full bg-[#EF4444]"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
              className="w-2 h-2 rounded-full bg-[#EF4444]"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
              className="w-2 h-2 rounded-full bg-[#EF4444]"
            />
          </div>
        </motion.div>
      </div>
    </MobileContainer>
  );
}
