import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';
import { Plus, X } from 'lucide-react';

const quickMeals = [
  { name: 'Oatmeal', calories: 150, protein: 5, carbs: 27 },
  { name: 'Chicken Salad', calories: 350, protein: 30, carbs: 10 },
  { name: 'Rice & Veggies', calories: 400, protein: 12, carbs: 60 },
  { name: 'Smoothie', calories: 200, protein: 8, carbs: 35 },
  { name: 'Eggs & Toast', calories: 300, protein: 18, carbs: 25 },
  { name: 'Pasta', calories: 450, protein: 15, carbs: 65 },
];

export default function DietTracker() {
  const { data, updateData } = useStore();
  const [showAdd, setShowAdd] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customCal, setCustomCal] = useState('');

  const addMeal = (meal: { name: string; calories: number; protein: number; carbs: number }) => {
    updateData({ diet: { meals: [...data.diet.meals, meal] } });
  };

  const removeMeal = (i: number) => {
    updateData({ diet: { meals: data.diet.meals.filter((_, idx) => idx !== i) } });
  };

  const addCustomMeal = () => {
    if (!customName.trim()) return;
    const cal = parseInt(customCal) || 200;
    addMeal({ name: customName, calories: cal, protein: Math.round(cal * 0.1), carbs: Math.round(cal * 0.3) });
    setCustomName('');
    setCustomCal('');
    setShowAdd(false);
  };

  const totals = data.diet.meals.reduce(
    (acc, m) => ({ calories: acc.calories + m.calories, protein: acc.protein + m.protein, carbs: acc.carbs + m.carbs }),
    { calories: 0, protein: 0, carbs: 0 }
  );

  return (
    <div className="py-4 space-y-6">
      <div className="text-center">
        <p className="text-4xl mb-2">🥗</p>
        <h2 className="text-xl font-bold">Diet Tracker</h2>
        <p className="text-sm text-muted-foreground">{data.diet.meals.length} meals logged</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Calories', value: totals.calories, unit: 'cal', color: 'text-sage' },
          { label: 'Protein', value: totals.protein, unit: 'g', color: 'text-peach-dark' },
          { label: 'Carbs', value: totals.carbs, unit: 'g', color: 'text-warm-dark' },
        ].map(s => (
          <div key={s.label} className="glass rounded-xl p-3 text-center">
            <p className={`text-xl font-bold ${s.color}`}>{s.value}<span className="text-xs">{s.unit}</span></p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Quick add */}
      <div>
        <p className="text-sm font-semibold mb-2">Quick Add</p>
        <div className="flex gap-2 flex-wrap">
          {quickMeals.map(meal => (
            <button
              key={meal.name}
              onClick={() => addMeal(meal)}
              className="glass px-3 py-2 rounded-xl text-xs font-semibold hover:shadow-card transition-shadow"
            >
              {meal.name} ({meal.calories} cal)
            </button>
          ))}
        </div>
      </div>

      {/* Custom meal */}
      <button onClick={() => setShowAdd(!showAdd)} className="flex items-center gap-2 text-sm font-semibold text-primary">
        <Plus size={16} /> Add Custom Meal
      </button>

      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="glass rounded-xl p-4 space-y-3">
              <input
                value={customName}
                onChange={e => setCustomName(e.target.value)}
                placeholder="Meal name"
                className="w-full bg-muted rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                value={customCal}
                onChange={e => setCustomCal(e.target.value)}
                placeholder="Calories (estimate)"
                type="number"
                className="w-full bg-muted rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button onClick={addCustomMeal} className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold">
                Add Meal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Meals list */}
      <div className="space-y-2">
        {data.diet.meals.map((meal, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-xl p-3 flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-semibold">{meal.name}</p>
              <p className="text-xs text-muted-foreground">{meal.calories} cal · {meal.protein}g protein · {meal.carbs}g carbs</p>
            </div>
            <button onClick={() => removeMeal(i)} className="p-1 rounded-lg hover:bg-destructive/10 transition-colors">
              <X size={14} className="text-muted-foreground" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
