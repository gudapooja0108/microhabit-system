import { motion } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';

export default function WaterTracker() {
  const { data, updateData } = useStore();
  const glasses = data.water;

  const setWater = (n: number) => {
    updateData({ water: n === glasses ? n - 1 : n });
  };

  return (
    <div className="py-4 space-y-6">
      <div className="text-center">
        <p className="text-4xl mb-2">💧</p>
        <h2 className="text-xl font-bold">Water Intake</h2>
        <p className="text-sm text-muted-foreground">Tap glasses to track your hydration</p>
      </div>

      <div className="flex justify-center gap-2 flex-wrap">
        {Array.from({ length: 8 }, (_, i) => {
          const filled = i < glasses;
          return (
            <motion.button
              key={i}
              whileTap={{ scale: 0.85 }}
              onClick={() => setWater(i + 1)}
              className="relative w-12 h-16 rounded-lg border-2 border-sky-dark/30 overflow-hidden transition-colors"
            >
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-sky-dark/70 rounded-b-md"
                initial={false}
                animate={{ height: filled ? '100%' : '0%' }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
              <span className="relative z-10 text-lg flex items-center justify-center h-full">
                {filled ? '💧' : '🥛'}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="text-center">
        <p className="text-3xl font-bold text-sky-dark">{glasses}/8</p>
        <p className="text-sm text-muted-foreground">
          {glasses === 0 && "Let's get started! Your body needs water 💦"}
          {glasses > 0 && glasses < 4 && "Good start! Keep sipping! 🌊"}
          {glasses >= 4 && glasses < 8 && "You're doing amazing! Halfway there! 💪"}
          {glasses === 8 && "Perfect hydration! You're a water champion! 🏆"}
        </p>
      </div>
    </div>
  );
}
