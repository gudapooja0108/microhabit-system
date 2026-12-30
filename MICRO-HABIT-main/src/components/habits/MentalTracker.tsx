import { motion } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';
import { Check } from 'lucide-react';

const moods = [
  { value: 1, emoji: '😢', label: 'Awful' },
  { value: 2, emoji: '😕', label: 'Bad' },
  { value: 3, emoji: '😐', label: 'Okay' },
  { value: 4, emoji: '😊', label: 'Good' },
  { value: 5, emoji: '🤩', label: 'Amazing' },
];

const activities = [
  { key: 'meditation', label: 'Meditation', emoji: '🧘' },
  { key: 'journaling', label: 'Journaling', emoji: '📝' },
  { key: 'gratitude', label: 'Gratitude', emoji: '🙏' },
  { key: 'breathing', label: 'Deep Breathing', emoji: '🌬️' },
];

export default function MentalTracker() {
  const { data, updateData } = useStore();

  const setMood = (value: number) => {
    updateData({ mental: { ...data.mental, mood: value } });
  };

  const toggleActivity = (key: string) => {
    updateData({
      mental: {
        ...data.mental,
        activities: { ...data.mental.activities, [key]: !data.mental.activities[key] },
      },
    });
  };

  return (
    <div className="py-4 space-y-6">
      <div className="text-center">
        <p className="text-4xl mb-2">🧠</p>
        <h2 className="text-xl font-bold">Mental Wellness</h2>
      </div>

      {/* Mood */}
      <div className="glass rounded-xl p-6 text-center space-y-4">
        <p className="text-sm font-semibold text-muted-foreground">How are you feeling?</p>
        <div className="flex justify-center gap-3">
          {moods.map(m => (
            <motion.button
              key={m.value}
              whileTap={{ scale: 0.8 }}
              onClick={() => setMood(m.value)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                data.mental.mood === m.value ? 'bg-rose scale-110 shadow-soft' : 'opacity-40 hover:opacity-70'
              }`}
            >
              <span className="text-3xl">{m.emoji}</span>
              <span className="text-[10px] font-semibold">{m.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Activities */}
      <div>
        <p className="text-sm font-semibold mb-3">Wellness Activities</p>
        <div className="space-y-2">
          {activities.map((act, i) => (
            <motion.button
              key={act.key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleActivity(act.key)}
              className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${
                data.mental.activities[act.key] ? 'bg-rose shadow-soft' : 'glass'
              }`}
            >
              <span className="text-2xl">{act.emoji}</span>
              <span className="flex-1 text-left font-semibold text-sm">{act.label}</span>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                data.mental.activities[act.key] ? 'bg-rose-dark text-primary-foreground' : 'border-2 border-border'
              }`}>
                {data.mental.activities[act.key] && <Check size={14} />}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
