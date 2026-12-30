import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';
import { Plus, Trash2, Check } from 'lucide-react';

const icons = ['🎯', '📚', '🎨', '🎵', '🏠', '💊', '🌱', '✏️', '🏊', '🧹'];

export default function CustomHabits() {
  const { customHabits, addCustomHabit, removeCustomHabit, toggleCustomHabit, data } = useStore();
  const [name, setName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('🎯');
  const [showForm, setShowForm] = useState(false);

  const handleAdd = () => {
    if (!name.trim()) return;
    addCustomHabit(name.trim(), selectedIcon);
    setName('');
    setShowForm(false);
  };

  return (
    <div className="py-4 space-y-6">
      <div className="text-center">
        <p className="text-4xl mb-2">⚡</p>
        <h2 className="text-xl font-bold">Custom Habits</h2>
        <p className="text-sm text-muted-foreground">Create your own habit trackers</p>
      </div>

      <button
        onClick={() => setShowForm(!showForm)}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-semibold"
      >
        <Plus size={18} /> Add New Habit
      </button>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="glass rounded-xl p-4 space-y-3">
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Habit name..."
                className="w-full bg-muted rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <div className="flex gap-2 flex-wrap">
                {icons.map(icon => (
                  <button
                    key={icon}
                    onClick={() => setSelectedIcon(icon)}
                    className={`text-2xl p-2 rounded-lg transition-all ${selectedIcon === icon ? 'bg-primary/10 scale-110' : ''}`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
              <button onClick={handleAdd} className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold">
                Create Habit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-2">
        {customHabits.map(habit => (
          <motion.div
            key={habit.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex items-center gap-3 p-4 rounded-xl transition-all ${
              data.custom[habit.id] ? 'bg-sage-light shadow-soft' : 'glass'
            }`}
          >
            <button onClick={() => toggleCustomHabit(habit.id)} className="flex items-center gap-3 flex-1">
              <span className="text-2xl">{habit.icon}</span>
              <span className={`font-semibold text-sm ${data.custom[habit.id] ? 'line-through opacity-60' : ''}`}>
                {habit.name}
              </span>
            </button>
            <div className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                data.custom[habit.id] ? 'bg-primary text-primary-foreground' : 'border-2 border-border'
              }`}>
                {data.custom[habit.id] && <Check size={14} />}
              </div>
              <button onClick={() => removeCustomHabit(habit.id)} className="p-1 rounded-lg hover:bg-destructive/10">
                <Trash2 size={14} className="text-muted-foreground" />
              </button>
            </div>
          </motion.div>
        ))}

        {customHabits.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-8">
            No custom habits yet. Create one above! 🌱
          </p>
        )}
      </div>
    </div>
  );
}
