import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import WaterTracker from '@/components/habits/WaterTracker';
import ExerciseTracker from '@/components/habits/ExerciseTracker';
import DietTracker from '@/components/habits/DietTracker';
import SkincareTracker from '@/components/habits/SkincareTracker';
import SleepTracker from '@/components/habits/SleepTracker';
import MentalTracker from '@/components/habits/MentalTracker';
import CustomHabits from '@/components/habits/CustomHabits';
import { Droplets, Dumbbell, Apple, Sparkles, Moon, Brain, Plus, ChevronRight } from 'lucide-react';

const habits = [
  { key: 'water', label: 'Water Tracker', icon: Droplets, color: 'bg-sky', textColor: 'text-sky-dark', desc: 'Stay hydrated with 8 glasses 💧' },
  { key: 'exercise', label: 'Exercise', icon: Dumbbell, color: 'bg-peach', textColor: 'text-peach-dark', desc: 'Move your body, feel alive 💪' },
  { key: 'diet', label: 'Diet & Nutrition', icon: Apple, color: 'bg-sage-light', textColor: 'text-sage', desc: 'Track your meals & macros 🥗' },
  { key: 'skincare', label: 'Skincare', icon: Sparkles, color: 'bg-lavender', textColor: 'text-lavender-dark', desc: 'Glow inside and out ✨' },
  { key: 'sleep', label: 'Sleep', icon: Moon, color: 'bg-warm', textColor: 'text-warm-dark', desc: 'Rest well, recover fully 🌙' },
  { key: 'mental', label: 'Mental Wellness', icon: Brain, color: 'bg-rose', textColor: 'text-rose-dark', desc: 'Your mind matters 🧠' },
  { key: 'custom', label: 'Custom Habits', icon: Plus, color: 'bg-muted', textColor: 'text-primary', desc: 'Build your own routines ⚡' },
];

const trackerMap: Record<string, JSX.Element> = {
  water: <WaterTracker />,
  exercise: <ExerciseTracker />,
  diet: <DietTracker />,
  skincare: <SkincareTracker />,
  sleep: <SleepTracker />,
  mental: <MentalTracker />,
  custom: <CustomHabits />,
};

export default function HabitsPage() {
  const location = useLocation();
  const initialTab = (location.state as any)?.tab || null;
  const [activeTab, setActiveTab] = useState<string | null>(initialTab);

  if (activeTab) {
    const habit = habits.find(h => h.key === activeTab);
    return (
      <div className="px-4 pt-6 pb-4 max-w-lg mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setActiveTab(null)}
          className="flex items-center gap-1 text-sm font-semibold text-primary mb-4 hover:opacity-80 transition-opacity"
        >
          ← All Habits
        </motion.button>
        <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
          {habit && <habit.icon size={24} className={habit.textColor} />}
          {habit?.label}
        </h1>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {trackerMap[activeTab] || <WaterTracker />}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="px-4 pt-6 pb-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-1">Habit Trackers</h1>
      <p className="text-sm text-muted-foreground mb-5">Tap a habit to start tracking 🎯</p>

      <div className="space-y-3">
        {habits.map((h, i) => (
          <motion.button
            key={h.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(h.key)}
            className={`w-full ${h.color} rounded-xl p-4 flex items-center gap-4 text-left transition-shadow hover:shadow-card`}
          >
            <div className={`p-3 rounded-xl bg-background/50`}>
              <h.icon size={22} className={h.textColor} />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-bold ${h.textColor}`}>{h.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{h.desc}</p>
            </div>
            <ChevronRight size={18} className="text-muted-foreground" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
