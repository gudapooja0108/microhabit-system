import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line, AreaChart, Area } from 'recharts';
import { TrendingUp, Award, Calendar, Flame, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function calcDayScore(dayData: any) {
  if (!dayData) return 0;
  const water = (dayData.water / 8) * 20;
  const ex = (Object.values(dayData.exercise.tasks).filter(Boolean).length / 5) * 20;
  const diet = dayData.diet.meals.length > 0 ? 15 : 0;
  const skin = (Object.values(dayData.skincare).filter(Boolean).length / 5) * 15;
  const sleep = Math.min(dayData.sleep.hours / 8, 1) * 15;
  const mental = (dayData.mental.mood / 5) * 15;
  return Math.round(water + ex + diet + skin + sleep + mental);
}

export default function StatsPage() {
  const { data, history, streak, getWellnessScore } = useStore();

  const weeklyData = useMemo(() => {
    const now = new Date();
    return dayLabels.map((label, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (6 - i));
      const key = d.toISOString().split('T')[0];
      return { name: label, score: calcDayScore(history[key]) };
    });
  }, [history]);

  const dailyChange = useMemo(() => {
    const now = new Date();
    const todayKey = now.toISOString().split('T')[0];
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = yesterday.toISOString().split('T')[0];
    const todayScore = calcDayScore(history[todayKey]);
    const yesterdayScore = calcDayScore(history[yesterdayKey]);
    return todayScore - yesterdayScore;
  }, [history]);

  const weekAvg = useMemo(() => {
    const scores = weeklyData.map(d => d.score).filter(s => s > 0);
    return scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  }, [weeklyData]);

  const heatmapData = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 28 }, (_, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (27 - i));
      const key = d.toISOString().split('T')[0];
      const dayData = history[key];
      if (!dayData) return { date: key, level: 0 };
      const s = calcDayScore(dayData) / 100;
      return { date: key, level: Math.min(Math.round(s * 4), 4) };
    });
  }, [history]);

  const habitBreakdown = [
    { name: 'Water', value: Math.round((data.water / 8) * 100), color: 'bg-sky' },
    { name: 'Exercise', value: Math.round((Object.values(data.exercise.tasks).filter(Boolean).length / 5) * 100), color: 'bg-peach' },
    { name: 'Diet', value: data.diet.meals.length > 0 ? Math.min(Math.round((data.diet.meals.reduce((s, m) => s + m.calories, 0) / 2000) * 100), 100) : 0, color: 'bg-sage-light' },
    { name: 'Skincare', value: Math.round((Object.values(data.skincare).filter(Boolean).length / 5) * 100), color: 'bg-lavender' },
    { name: 'Sleep', value: Math.round(Math.min(data.sleep.hours / 8, 1) * 100), color: 'bg-warm' },
    { name: 'Mental', value: Math.round((data.mental.mood / 5) * 100), color: 'bg-rose' },
  ];

  // Weekly habit trends (per habit per day)
  const habitTrends = useMemo(() => {
    const now = new Date();
    return dayLabels.map((label, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (6 - i));
      const key = d.toISOString().split('T')[0];
      const dd = history[key];
      return {
        name: label,
        water: dd ? Math.round((dd.water / 8) * 100) : 0,
        exercise: dd ? Math.round((Object.values(dd.exercise.tasks).filter(Boolean).length / 5) * 100) : 0,
        sleep: dd ? Math.round(Math.min(dd.sleep.hours / 8, 1) * 100) : 0,
        mental: dd ? Math.round((dd.mental.mood / 5) * 100) : 0,
      };
    });
  }, [history]);

  const bestDay = useMemo(() => {
    const best = weeklyData.reduce((a, b) => (a.score > b.score ? a : b), weeklyData[0]);
    return best.name;
  }, [weeklyData]);

  return (
    <div className="px-4 pt-6 pb-4 max-w-lg mx-auto space-y-5">
      <h1 className="text-2xl font-bold">Analytics 📊</h1>

      {/* Stats summary */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: Flame, label: 'Streak', value: `${streak} days`, color: 'text-peach-dark', sub: 'Keep going! 🔥' },
          { icon: Award, label: 'Today', value: `${getWellnessScore()}%`, color: 'text-primary', sub: dailyChange >= 0 ? `+${dailyChange} vs yesterday` : `${dailyChange} vs yesterday` },
          { icon: Calendar, label: 'Week Avg', value: `${weekAvg}%`, color: 'text-lavender-dark', sub: `Best: ${bestDay}` },
          { icon: TrendingUp, label: 'Total Days', value: `${Object.keys(history).length}`, color: 'text-sky-dark', sub: 'Tracked' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-1">
              <s.icon size={16} className={s.color} />
              <span className="text-xs font-semibold text-muted-foreground">{s.label}</span>
            </div>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5 flex items-center gap-1">
              {s.label === 'Today' && (
                dailyChange > 0 ? <ArrowUpRight size={10} className="text-primary" /> :
                dailyChange < 0 ? <ArrowDownRight size={10} className="text-destructive" /> :
                <Minus size={10} />
              )}
              {s.sub}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Weekly wellness chart */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="glass rounded-xl p-4">
        <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
          <TrendingUp size={16} className="text-primary" /> Weekly Wellness Score
        </h3>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(152, 35%, 50%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(152, 35%, 50%)" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'hsl(220, 10%, 50%)' }} />
              <YAxis hide domain={[0, 100]} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: '12px' }}
                formatter={(value: number) => [`${value}%`, 'Score']}
              />
              <Area type="monotone" dataKey="score" stroke="hsl(152, 35%, 50%)" strokeWidth={2.5} fill="url(#scoreGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Habit Trends */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="glass rounded-xl p-4">
        <h3 className="text-sm font-bold mb-3">Habit Trends (This Week)</h3>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={habitTrends}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'hsl(220, 10%, 50%)' }} />
              <YAxis hide domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: '11px' }} />
              <Line type="monotone" dataKey="water" stroke="hsl(200, 60%, 55%)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="exercise" stroke="hsl(20, 50%, 65%)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="sleep" stroke="hsl(35, 40%, 55%)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="mental" stroke="hsl(350, 40%, 60%)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-3 mt-2">
          {[
            { label: 'Water', color: 'hsl(200, 60%, 55%)' },
            { label: 'Exercise', color: 'hsl(20, 50%, 65%)' },
            { label: 'Sleep', color: 'hsl(35, 40%, 55%)' },
            { label: 'Mental', color: 'hsl(350, 40%, 60%)' },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
              <span className="text-[10px] font-medium text-muted-foreground">{l.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Heatmap */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="glass rounded-xl p-4">
        <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
          <Calendar size={16} className="text-primary" /> 4-Week Activity
        </h3>
        <div className="grid grid-cols-7 gap-1.5">
          {heatmapData.map((d, i) => (
            <div
              key={i}
              className="aspect-square rounded-md transition-colors"
              style={{
                backgroundColor: d.level === 0
                  ? 'hsl(var(--muted))'
                  : `hsl(152, 35%, ${75 - d.level * 10}%)`,
              }}
              title={`${d.date}: Level ${d.level}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5 mt-2 justify-end">
          <span className="text-[9px] text-muted-foreground">Less</span>
          {[0, 1, 2, 3, 4].map(l => (
            <div
              key={l}
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: l === 0 ? 'hsl(var(--muted))' : `hsl(152, 35%, ${75 - l * 10}%)` }}
            />
          ))}
          <span className="text-[9px] text-muted-foreground">More</span>
        </div>
      </motion.div>

      {/* Today's Breakdown */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="glass rounded-xl p-4">
        <h3 className="text-sm font-bold mb-3">Today's Breakdown</h3>
        <div className="space-y-3">
          {habitBreakdown.map(h => (
            <div key={h.name} className="flex items-center gap-3">
              <span className="text-xs font-semibold w-16">{h.name}</span>
              <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${h.color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${h.value}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
              <span className="text-xs font-bold w-10 text-right">{h.value}%</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
