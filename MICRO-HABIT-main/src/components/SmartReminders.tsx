import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Volume2, VolumeX } from 'lucide-react';
import { useStore } from '@/contexts/StoreContext';

interface Reminder {
  id: string;
  message: string;
  emoji: string;
  type: 'water' | 'exercise' | 'sleep' | 'diet' | 'mental' | 'general';
}

function generateReminders(data: any): Reminder[] {
  const reminders: Reminder[] = [];
  const hour = new Date().getHours();

  if (data.water < 4 && hour > 12) {
    reminders.push({ id: 'water', message: "You've only had " + data.water + " glasses! Drink up, your body needs it! 💧", emoji: '💧', type: 'water' });
  }
  if (data.water < 2 && hour > 10) {
    reminders.push({ id: 'water-urgent', message: "Hydration alert! You're behind on water today 🚰", emoji: '🚨', type: 'water' });
  }

  const exDone = Object.values(data.exercise.tasks).filter(Boolean).length;
  if (exDone === 0 && hour > 14) {
    reminders.push({ id: 'exercise', message: "Haven't moved yet? Even 5 mins of stretching counts! 🧘", emoji: '💪', type: 'exercise' });
  }

  if (data.diet.meals.length === 0 && hour > 13) {
    reminders.push({ id: 'diet', message: "Don't forget to log your meals! Your nutrition matters 🥗", emoji: '🍎', type: 'diet' });
  }

  const skinDone = Object.values(data.skincare).filter(Boolean).length;
  if (skinDone === 0 && hour > 10) {
    reminders.push({ id: 'skincare', message: "Time for your skincare routine! Your skin will thank you ✨", emoji: '✨', type: 'general' });
  }

  if (hour >= 21 && data.sleep.hours < 6) {
    reminders.push({ id: 'sleep', message: "It's getting late! Start winding down for a good night's sleep 🌙", emoji: '🌙', type: 'sleep' });
  }

  if (data.mental.mood <= 2) {
    reminders.push({ id: 'mental', message: "Noticed you're feeling low. Want to try a breathing exercise? 🧘‍♀️", emoji: '💚', type: 'mental' });
  }

  if (hour === 7 || hour === 8) {
    reminders.push({ id: 'morning', message: "Good morning sunshine! ☀️ Start your day with a glass of water!", emoji: '☀️', type: 'general' });
  }

  return reminders;
}

export default function SmartReminders() {
  const { data } = useStore();
  const [visible, setVisible] = useState<Reminder[]>([]);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showBell, setShowBell] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastNotifRef = useRef<number>(0);

  useEffect(() => {
    // Create a subtle notification sound using Web Audio API
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    audioRef.current = null; // We'll use oscillator instead

    const playNotifSound = () => {
      if (!soundEnabled) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
      } catch {}
    };

    const check = () => {
      const reminders = generateReminders(data).filter(r => !dismissed.has(r.id));
      if (reminders.length > 0 && Date.now() - lastNotifRef.current > 60000) {
        setVisible(reminders.slice(0, 3));
        setShowBell(true);
        playNotifSound();
        lastNotifRef.current = Date.now();
      }
    };

    check();
    const interval = setInterval(check, 120000); // Check every 2 min
    return () => { clearInterval(interval); ctx.close(); };
  }, [data, dismissed, soundEnabled]);

  const dismiss = (id: string) => {
    setDismissed(prev => new Set([...prev, id]));
    setVisible(prev => prev.filter(r => r.id !== id));
  };

  const dismissAll = () => {
    setVisible([]);
    setShowBell(false);
  };

  if (visible.length === 0 && !showBell) return null;

  return (
    <>
      {/* Floating bell */}
      {showBell && visible.length === 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed top-4 right-4 z-50 p-3 rounded-full bg-primary text-primary-foreground shadow-glow"
          onClick={() => {
            const reminders = generateReminders(data).filter(r => !dismissed.has(r.id));
            setVisible(reminders.slice(0, 3));
          }}
        >
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full text-[9px] font-bold text-destructive-foreground flex items-center justify-center">
            !
          </span>
        </motion.button>
      )}

      {/* Notifications panel */}
      <AnimatePresence>
        {visible.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 left-4 right-4 z-50 max-w-md mx-auto space-y-2"
          >
            <div className="flex justify-between items-center px-1">
              <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
                <Bell size={12} /> Smart Reminders
              </span>
              <div className="flex items-center gap-2">
                <button onClick={() => setSoundEnabled(!soundEnabled)} className="text-muted-foreground">
                  {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                </button>
                <button onClick={dismissAll} className="text-xs font-semibold text-primary">
                  Dismiss All
                </button>
              </div>
            </div>
            {visible.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-3 flex items-center gap-3 shadow-card"
              >
                <span className="text-xl">{r.emoji}</span>
                <p className="flex-1 text-xs font-medium">{r.message}</p>
                <button onClick={() => dismiss(r.id)} className="text-muted-foreground hover:text-foreground p-1">
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
