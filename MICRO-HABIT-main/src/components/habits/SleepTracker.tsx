import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';
import { Moon, Sun, Coffee, Smartphone, BookOpen, Music, Bath } from 'lucide-react';

const qualityEmojis = ['😫', '😕', '😐', '😊', '😴', '🌟'];
const qualityLabels = ['Terrible', 'Poor', 'Okay', 'Good', 'Great', 'Perfect'];

const sleepTips = [
  { icon: '📵', tip: 'Put phone away 30min before bed', category: 'before' },
  { icon: '🛁', tip: 'Take a warm shower/bath', category: 'before' },
  { icon: '📖', tip: 'Read a calming book', category: 'before' },
  { icon: '🧘', tip: 'Try a 5-min breathing exercise', category: 'before' },
  { icon: '☕', tip: 'No caffeine after 2 PM', category: 'during-day' },
  { icon: '🌡️', tip: 'Keep room cool (65-68°F / 18-20°C)', category: 'environment' },
  { icon: '🌑', tip: 'Make your room as dark as possible', category: 'environment' },
  { icon: '🎵', tip: 'Try white noise or rain sounds', category: 'environment' },
  { icon: '⏰', tip: 'Keep a consistent sleep schedule', category: 'routine' },
  { icon: '🍽️', tip: 'Avoid heavy meals 2h before bed', category: 'during-day' },
];

function getBedtimeSuggestion(hours: number) {
  const wakeHour = 7;
  const bedHour = ((wakeHour - hours) + 24) % 24;
  const ampm = bedHour >= 12 ? 'PM' : 'AM';
  const displayHour = bedHour > 12 ? bedHour - 12 : bedHour === 0 ? 12 : bedHour;
  return `${displayHour}:00 ${ampm}`;
}

function getSleepMessage(hours: number, quality: number) {
  if (hours < 5) return { msg: "You really need more rest! Your body is begging for sleep 😟", color: 'text-destructive' };
  if (hours < 6) return { msg: "That's quite low. Try to get at least 7 hours tonight! 🌛", color: 'text-peach-dark' };
  if (hours < 7) return { msg: "Almost there! Just a bit more sleep would be perfect 💪", color: 'text-warm-dark' };
  if (hours <= 9) {
    if (quality >= 4) return { msg: "Amazing! You're getting perfect rest! 🌟", color: 'text-primary' };
    return { msg: "Great hours! Focus on sleep quality too 😊", color: 'text-primary' };
  }
  return { msg: "Lots of sleep! Make sure you feel energized, not groggy 💤", color: 'text-lavender-dark' };
}

export default function SleepTracker() {
  const { data, updateData } = useStore();
  const [showTips, setShowTips] = useState(false);
  const [currentTipIdx, setCurrentTipIdx] = useState(0);

  const hour = new Date().getHours();
  const isNight = hour >= 20 || hour < 6;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIdx(prev => (prev + 1) % sleepTips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const sleepMsg = getSleepMessage(data.sleep.hours, data.sleep.quality);

  return (
    <div className="py-4 space-y-5">
      <div className="text-center">
        <motion.p className="text-4xl mb-2" animate={{ rotate: isNight ? [0, -10, 10, 0] : 0 }} transition={{ duration: 2, repeat: Infinity }}>
          {isNight ? '🌙' : '☀️'}
        </motion.p>
        <h2 className="text-xl font-bold">Sleep Tracker</h2>
        <p className="text-xs text-muted-foreground mt-1">
          {isNight ? 'Good night! Time to wind down 🌟' : 'Track last night\'s sleep ☕'}
        </p>
      </div>

      {/* Hours slider */}
      <div className="glass rounded-xl p-6 text-center space-y-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Moon size={12} /> Hours of Sleep</span>
          <span className="font-semibold">Suggested bedtime: {getBedtimeSuggestion(data.sleep.hours)}</span>
        </div>
        <p className="text-5xl font-bold text-warm-dark">
          {data.sleep.hours}<span className="text-lg">h</span>
        </p>
        <div className="relative">
          <input
            type="range"
            min={0}
            max={12}
            step={0.5}
            value={data.sleep.hours}
            onChange={e => updateData({ sleep: { ...data.sleep, hours: parseFloat(e.target.value) } })}
            className="w-full accent-warm-dark"
          />
          <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
            <span>0h</span><span>3h</span><span>6h</span><span>9h</span><span>12h</span>
          </div>
        </div>
        <motion.p key={sleepMsg.msg} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`text-sm font-medium ${sleepMsg.color}`}>
          {sleepMsg.msg}
        </motion.p>
      </div>

      {/* Quality */}
      <div className="glass rounded-xl p-6 text-center space-y-4">
        <p className="text-sm font-semibold text-muted-foreground">Sleep Quality</p>
        <div className="flex justify-center gap-2">
          {qualityEmojis.map((emoji, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.8 }}
              onClick={() => updateData({ sleep: { ...data.sleep, quality: i } })}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                data.sleep.quality === i ? 'bg-warm scale-110 shadow-soft' : 'opacity-40 hover:opacity-70'
              }`}
            >
              <span className="text-2xl">{emoji}</span>
              <span className="text-[9px] font-semibold">{qualityLabels[i]}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Rotating Tip */}
      <motion.div className="bg-accent rounded-xl p-4 text-center" layout>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTipIdx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center justify-center gap-3"
          >
            <span className="text-2xl">{sleepTips[currentTipIdx].icon}</span>
            <p className="text-sm font-medium text-accent-foreground">{sleepTips[currentTipIdx].tip}</p>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Tips Toggle */}
      <button
        onClick={() => setShowTips(!showTips)}
        className="w-full py-3 rounded-xl glass text-sm font-semibold text-primary flex items-center justify-center gap-2"
      >
        {showTips ? 'Hide' : 'Show'} Good Night Tips 🌙
      </button>

      <AnimatePresence>
        {showTips && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2 overflow-hidden"
          >
            {sleepTips.map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl p-3 flex items-center gap-3"
              >
                <span className="text-xl">{tip.icon}</span>
                <div>
                  <p className="text-sm font-medium">{tip.tip}</p>
                  <p className="text-[10px] text-muted-foreground capitalize">{tip.category.replace('-', ' ')}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
