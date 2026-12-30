import { motion } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';
import { Check } from 'lucide-react';

const exercises = [
  { key: 'stretch', label: 'Stretching', emoji: '🧘', cal: 30 },
  { key: 'walk', label: 'Walking', emoji: '🚶', cal: 80 },
  { key: 'run', label: 'Running', emoji: '🏃', cal: 200 },
  { key: 'yoga', label: 'Yoga', emoji: '🧘‍♀️', cal: 100 },
  { key: 'pushups', label: 'Push-ups', emoji: '💪', cal: 50 },
];

export default function ExerciseTracker() {
  const { data, updateData } = useStore();
  const tasks = data.exercise.tasks;

  const toggle = (key: string, cal: number) => {
    const newTasks = { ...tasks, [key]: !tasks[key] };
    const newCal = Object.entries(newTasks).reduce((s, [k, v]) => {
      const ex = exercises.find(e => e.key === k);
      return s + (v && ex ? ex.cal : 0);
    }, 0);
    updateData({ exercise: { tasks: newTasks, calories: newCal } });
  };

  const done = Object.values(tasks).filter(Boolean).length;

  return (
    <div className="py-4 space-y-6">
      <div className="text-center">
        <p className="text-4xl mb-2">🏋️</p>
        <h2 className="text-xl font-bold">Exercise</h2>
        <p className="text-sm text-muted-foreground">{done}/5 completed</p>
      </div>

      <div className="space-y-2">
        {exercises.map((ex, i) => (
          <motion.button
            key={ex.key}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggle(ex.key, ex.cal)}
            className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${
              tasks[ex.key] ? 'bg-peach shadow-soft' : 'glass'
            }`}
          >
            <span className="text-2xl">{ex.emoji}</span>
            <div className="flex-1 text-left">
              <p className="font-semibold text-sm">{ex.label}</p>
              <p className="text-xs text-muted-foreground">~{ex.cal} cal</p>
            </div>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
              tasks[ex.key] ? 'bg-peach-dark text-primary-foreground' : 'border-2 border-border'
            }`}>
              {tasks[ex.key] && <Check size={14} />}
            </div>
          </motion.button>
        ))}
      </div>

      <div className="glass rounded-xl p-4 text-center">
        <p className="text-sm text-muted-foreground">Calories Burned</p>
        <p className="text-3xl font-bold text-peach-dark">{data.exercise.calories}</p>
      </div>

      {done === 5 && (
        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-center text-3xl animate-bounce_gentle">
          🎉 Amazing workout!
        </motion.div>
      )}
    </div>
  );
}
