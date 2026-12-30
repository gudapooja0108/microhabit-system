import { motion } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';
import { Check } from 'lucide-react';

const steps = [
  { key: 'cleanser', label: 'Cleanser', emoji: '🧴' },
  { key: 'toner', label: 'Toner', emoji: '💦' },
  { key: 'serum', label: 'Serum', emoji: '✨' },
  { key: 'moisturizer', label: 'Moisturizer', emoji: '🧊' },
  { key: 'sunscreen', label: 'Sunscreen', emoji: '☀️' },
];

export default function SkincareTracker() {
  const { data, updateData } = useStore();
  const done = Object.values(data.skincare).filter(Boolean).length;
  const progress = Math.round((done / 5) * 100);

  const toggle = (key: string) => {
    updateData({ skincare: { ...data.skincare, [key]: !data.skincare[key] } });
  };

  return (
    <div className="py-4 space-y-6">
      <div className="text-center">
        <p className="text-4xl mb-2">✨</p>
        <h2 className="text-xl font-bold">Skincare Routine</h2>
        <p className="text-sm text-muted-foreground">{done}/5 steps complete</p>
      </div>

      {/* Progress bar */}
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-lavender-dark rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="space-y-2">
        {steps.map((step, i) => (
          <motion.button
            key={step.key}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggle(step.key)}
            className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${
              data.skincare[step.key] ? 'bg-lavender shadow-soft' : 'glass'
            }`}
          >
            <span className="text-2xl">{step.emoji}</span>
            <span className="flex-1 text-left font-semibold text-sm">{step.label}</span>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
              data.skincare[step.key] ? 'bg-lavender-dark text-primary-foreground' : 'border-2 border-border'
            }`}>
              {data.skincare[step.key] && <Check size={14} />}
            </div>
          </motion.button>
        ))}
      </div>

      {done === 5 && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-sm font-semibold text-lavender-dark">
          Glowing skin loading... ✨🌟
        </motion.p>
      )}
    </div>
  );
}
