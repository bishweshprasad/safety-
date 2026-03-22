import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Shield, Hospital, Store, Train, Navigation } from 'lucide-react';
import { motion } from 'motion/react';
import { MobileContainer } from '../components/MobileContainer';
import { BottomNavigation } from '../components/BottomNavigation';

export default function NearbySafePlacesScreen() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const places = [
    {
      id: '1',
      type: 'police',
      name: 'Central Police Station',
      distance: '0.5 km',
      icon: Shield,
      color: '#3B82F6',
    },
    {
      id: '2',
      type: 'hospital',
      name: 'City Hospital',
      distance: '1.2 km',
      icon: Hospital,
      color: '#EF4444',
    },
    {
      id: '3',
      type: 'store',
      name: '7-Eleven (24/7)',
      distance: '0.3 km',
      icon: Store,
      color: '#22C55E',
    },
    {
      id: '4',
      type: 'metro',
      name: 'Metro Station - Line 2',
      distance: '0.8 km',
      icon: Train,
      color: '#8B5CF6',
    },
    {
      id: '5',
      type: 'police',
      name: 'North Police Station',
      distance: '2.1 km',
      icon: Shield,
      color: '#3B82F6',
    },
    {
      id: '6',
      type: 'hospital',
      name: 'Emergency Care Center',
      distance: '1.8 km',
      icon: Hospital,
      color: '#EF4444',
    },
  ];

  const filters = [
    { value: 'all', label: 'All' },
    { value: 'police', label: 'Police' },
    { value: 'hospital', label: 'Hospitals' },
    { value: 'store', label: 'Stores' },
    { value: 'metro', label: 'Metro' },
  ];

  const filteredPlaces = filter === 'all' ? places : places.filter((p) => p.type === filter);

  return (
    <MobileContainer>
      <div className="flex flex-col h-full bg-[#0F172A] overflow-y-auto pb-24">
        {/* Header */}
        <div className="px-6 py-6 bg-[#1E293B] border-b border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={() => navigate('/home')}>
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-white text-xl font-bold">Nearby Safe Places</h1>
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  filter === f.value
                    ? 'bg-[#EF4444] text-white'
                    : 'bg-[#0F172A] text-[#CBD5E1] border border-white/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Map Preview */}
        <div className="relative h-48 bg-gradient-to-br from-[#1E293B] to-[#0F172A] border-b border-white/10">
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />

          {/* Location markers */}
          {filteredPlaces.slice(0, 4).map((place, index) => (
            <motion.div
              key={place.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="absolute w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
              style={{
                backgroundColor: place.color,
                left: `${20 + index * 20}%`,
                top: `${30 + (index % 2) * 30}%`,
              }}
            >
              <place.icon className="w-4 h-4 text-white" />
            </motion.div>
          ))}

          {/* Current location */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 w-6 h-6 rounded-full bg-[#22C55E]"
              />
              <div className="relative w-4 h-4 bg-[#22C55E] rounded-full border-2 border-white" />
            </div>
          </div>
        </div>

        {/* Places List */}
        <div className="flex-1 px-6 py-4">
          <h3 className="text-white font-semibold mb-3">
            {filteredPlaces.length} places nearby
          </h3>
          <div className="space-y-3">
            {filteredPlaces.map((place, index) => {
              const Icon = place.icon;
              return (
                <motion.div
                  key={place.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-[#1E293B] rounded-2xl p-4 border border-white/10"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${place.color}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: place.color }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold">{place.name}</h4>
                      <p className="text-[#CBD5E1] text-sm">{place.distance} away</p>
                    </div>
                    <button className="w-10 h-10 bg-[#EF4444] rounded-full flex items-center justify-center hover:bg-[#DC2626] transition-all">
                      <Navigation className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <BottomNavigation />
    </MobileContainer>
  );
}
