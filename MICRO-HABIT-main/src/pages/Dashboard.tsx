import { motion } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';
import { getGreeting, getInsights, getMotivation } from '@/lib/ai-responses';
import { Droplets, Dumbbell, Apple, Sparkles, Moon, Brain, TrendingUp, Award, ArrowRight, Flame, Calendar, ChevronRight, PenLine, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';
import { useMemo, useState, useEffect } from 'react';

const habitCards = [
  { key: 'water', label: 'Water', icon: Droplets, color: 'bg-sky', textColor: 'text-sky-dark', emoji: '💧' },
  { key: 'exercise', label: 'Exercise', icon: Dumbbell, color: 'bg-peach', textColor: 'text-peach-dark', emoji: '💪' },
  { key: 'diet', label: 'Diet', icon: Apple, color: 'bg-sage-light', textColor: 'text-sage', emoji: '🥗' },
  { key: 'skincare', label: 'Skincare', icon: Sparkles, color: 'bg-lavender', textColor: 'text-lavender-dark', emoji: '✨' },
  { key: 'sleep', label: 'Sleep', icon: Moon, color: 'bg-warm', textColor: 'text-warm-dark', emoji: '🌙' },
  { key: 'mental', label: 'Mental', icon: Brain, color: 'bg-rose', textColor: 'text-rose-dark', emoji: '🧠' },
];

export default function Dashboard() {
  const { data, getWellnessScore, streak, history, mirrorNotes } = useStore();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const score = getWellnessScore();
  const insights = useMemo(() => getInsights(data), [data]);
  const [greeting, setGreeting] = useState('');
  const [motivation, setMotivation] = useState('');

  // Real date/time
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    setGreeting(getGreeting());
    setMotivation(getMotivation());
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const habitProgress: Record<string, number> = {
    water: Math.round((data.water / 8) * 100),
    exercise: Math.round((Object.values(data.exercise.tasks).filter(Boolean).length / 5) * 100),
    diet: data.diet.meals.length > 0 ? Math.min(Math.round((data.diet.meals.reduce((s, m) => s + m.calories, 0) / 2000) * 100), 100) : 0,
    skincare: Math.round((Object.values(data.skincare).filter(Boolean).length / 5) * 100),
    sleep: Math.round(Math.min(data.sleep.hours / 8, 1) * 100),
    mental: Math.round((data.mental.mood / 5) * 100),
  };

  const avgScore = useMemo(() => {
    const now = new Date();
    const scores = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const dayData = history[key];
      if (!dayData) return 0;
      const water = (dayData.water / 8) * 20;
      const ex = (Object.values(dayData.exercise.tasks).filter(Boolean).length / 5) * 20;
      const diet = dayData.diet.meals.length > 0 ? 15 : 0;
      const skin = (Object.values(dayData.skincare).filter(Boolean).length / 5) * 15;
      const sleep = Math.min(dayData.sleep.hours / 8, 1) * 15;
      const mental = (dayData.mental.mood / 5) * 15;
      return water + ex + diet + skin + sleep + mental;
    }).filter(s => s > 0);
    return scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  }, [history]);

  const recentNotes = mirrorNotes.slice(-2).reverse();

  return (
    <div className="px-4 pt-6 pb-4 max-w-4xl mx-auto space-y-5">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <Button variant="ghost" size="sm" onClick={logout} className="flex items-center gap-2">
          <LogOut size={18} />
          Logout
        </Button>
      </div>
      {/* Date & Greeting */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
        <p className="text-xs text-muted-foreground font-semibold">{dateStr} · {timeStr}</p>
        <h1 className="text-2xl font-bold text-foreground">{greeting}</h1>
        <p className="text-sm text-muted-foreground">{motivation}</p>
      </motion.div>

      {/* Wellness Score + Streak */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="gradient-primary rounded-2xl p-5 text-primary-foreground shadow-glow"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs opacity-80 font-semibold uppercase tracking-wide">Daily Wellness</p>
            <p className="text-5xl font-bold mt-1">{score}<span className="text-xl opacity-70">/100</span></p>
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-1">
                <Flame size={14} className="opacity-80" />
                <span className="text-xs opacity-80 font-semibold">{streak} day streak</span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp size={14} className="opacity-80" />
                <span className="text-xs opacity-80 font-semibold">Avg: {avgScore}%</span>
              </div>
            </div>
          </div>
          <div className="w-20 h-20 rounded-full border-4 border-primary-foreground/30 flex items-center justify-center">
            <div className="text-3xl">{score >= 80 ? '🌟' : score >= 60 ? '💪' : score >= 40 ? '🌱' : '🌿'}</div>
          </div>
        </div>
      </motion.div>

      {/* Quick Insights */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="grid grid-cols-2 gap-3">
        <div className="glass rounded-xl p-4">
          <div className="flex items-center gap-2">
            <Award size={16} className="text-primary" />
            <span className="text-xs font-semibold text-muted-foreground">Best Habit</span>
          </div>
          <p className="text-base font-bold mt-1">{insights.best} 🏆</p>
        </div>
        <div className="glass rounded-xl p-4">
          <div className="flex items-center gap-2">
            <ArrowRight size={16} className="text-peach-dark" />
            <span className="text-xs font-semibold text-muted-foreground">Focus On</span>
          </div>
          <p className="text-base font-bold mt-1">{insights.weak} 💡</p>
        </div>
      </motion.div>

      {/* AI Tip */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-accent rounded-xl p-4">
        <p className="text-sm text-accent-foreground font-medium">💡 {insights.tip}</p>
      </motion.div>

      {/* Habit Progress Cards */}
      <div>
        <h2 className="text-lg font-bold mb-3">Today's Habits</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {habitCards.map((h, i) => (
            <motion.button
              key={h.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/habits', { state: { tab: h.key } })}
              className={`${h.color} rounded-xl p-4 text-left transition-shadow hover:shadow-card`}
            >
              <div className="flex items-center justify-between">
                <h.icon size={22} className={h.textColor} />
                <span className="text-lg">{h.emoji}</span>
              </div>
              <p className={`text-sm font-bold mt-2 ${h.textColor}`}>{h.label}</p>
              <div className="mt-2 h-2 bg-foreground/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-foreground/25 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${habitProgress[h.key]}%` }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.04 }}
                />
              </div>
              <p className="text-xs mt-1 font-semibold opacity-70">{habitProgress[h.key]}%</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Weekly Summary Link */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          onClick={() => navigate('/weekly')}
          className="glass rounded-xl p-4 flex items-center justify-between group hover:shadow-card transition-all"
        >
          <div className="flex items-center gap-3">
            <Calendar size={20} className="text-primary" />
            <div className="text-left">
              <p className="text-sm font-bold">Weekly Summary</p>
              <p className="text-xs text-muted-foreground">Charts, trends & heatmap</p>
            </div>
          </div>
          <ChevronRight size={16} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* Mirror Notes Link */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          onClick={() => navigate('/mirror')}
          className="glass rounded-xl p-4 flex items-center justify-between group hover:shadow-card transition-all"
        >
          <div className="flex items-center gap-3">
            <PenLine size={20} className="text-primary" />
            <div className="text-left">
              <p className="text-sm font-bold">Mirror Notes</p>
              <p className="text-xs text-muted-foreground">{mirrorNotes.length} notes · Reflect & grow</p>
            </div>
          </div>
          <ChevronRight size={16} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* Recent Mirror Notes Preview */}
      {recentNotes.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="glass rounded-xl p-4 space-y-2">
          <p className="text-xs font-bold text-muted-foreground">Recent Reflections 🪞</p>
          {recentNotes.map(note => (
            <div key={note.id} className="bg-muted/50 rounded-lg p-3">
              <p className="text-xs line-clamp-2">{note.content}</p>
              <p className="text-[9px] text-muted-foreground mt-1">
                {new Date(note.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
