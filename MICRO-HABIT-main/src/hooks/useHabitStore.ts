import { useState, useEffect, useCallback } from 'react';

export interface HabitData {
  date: string;
  water: number;
  exercise: { tasks: Record<string, boolean>; calories: number };
  diet: { meals: { name: string; calories: number; protein: number; carbs: number }[] };
  skincare: Record<string, boolean>;
  sleep: { hours: number; quality: number };
  mental: { mood: number; activities: Record<string, boolean> };
  custom: Record<string, boolean>;
}

export interface CustomHabit {
  id: string;
  name: string;
  icon: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface MirrorNote {
  id: string;
  content: string;
  aiResponse?: string;
  timestamp: number;
}

const today = () => new Date().toISOString().split('T')[0];

const defaultHabitData = (): HabitData => ({
  date: today(),
  water: 0,
  exercise: { tasks: { stretch: false, walk: false, run: false, yoga: false, pushups: false }, calories: 0 },
  diet: { meals: [] },
  skincare: { cleanser: false, toner: false, moisturizer: false, sunscreen: false, serum: false },
  sleep: { hours: 7, quality: 3 },
  mental: { mood: 3, activities: { meditation: false, journaling: false, gratitude: false, breathing: false } },
  custom: {},
});

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch { return fallback; }
}

function saveToStorage(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function useHabitStore() {
  const [data, setData] = useState<HabitData>(() => {
    const stored = loadFromStorage<HabitData>(`habits_${today()}`, defaultHabitData());
    return stored.date === today() ? stored : defaultHabitData();
  });
  const [history, setHistory] = useState<Record<string, HabitData>>(() => loadFromStorage('habit_history', {}));
  const [customHabits, setCustomHabits] = useState<CustomHabit[]>(() => loadFromStorage('custom_habits', []));
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => loadFromStorage('chat_messages', []));
  const [mirrorNotes, setMirrorNotes] = useState<MirrorNote[]>(() => loadFromStorage('mirror_notes', []));
  const [streak, setStreak] = useState(() => loadFromStorage('streak', 0));

  useEffect(() => {
    saveToStorage(`habits_${today()}`, data);
    const h = { ...history, [today()]: data };
    setHistory(h);
    saveToStorage('habit_history', h);
  }, [data]);

  useEffect(() => { saveToStorage('custom_habits', customHabits); }, [customHabits]);
  useEffect(() => { saveToStorage('chat_messages', chatMessages); }, [chatMessages]);
  useEffect(() => { saveToStorage('mirror_notes', mirrorNotes); }, [mirrorNotes]);
  useEffect(() => { saveToStorage('streak', streak); }, [streak]);

  const updateData = useCallback((updates: Partial<HabitData>) => {
    setData(prev => ({ ...prev, ...updates }));
  }, []);

  const getWellnessScore = useCallback(() => {
    let score = 0;
    score += Math.min(data.water / 8, 1) * 20;
    const exDone = Object.values(data.exercise.tasks).filter(Boolean).length;
    score += (exDone / 5) * 20;
    score += data.diet.meals.length > 0 ? 15 : 0;
    const skDone = Object.values(data.skincare).filter(Boolean).length;
    score += (skDone / 5) * 15;
    score += (data.sleep.hours >= 7 ? 15 : (data.sleep.hours / 7) * 15);
    score += (data.mental.mood / 5) * 15;
    return Math.round(score);
  }, [data]);

  const addCustomHabit = useCallback((name: string, icon: string) => {
    const habit: CustomHabit = { id: Date.now().toString(), name, icon };
    setCustomHabits(prev => [...prev, habit]);
    setData(prev => ({ ...prev, custom: { ...prev.custom, [habit.id]: false } }));
  }, []);

  const removeCustomHabit = useCallback((id: string) => {
    setCustomHabits(prev => prev.filter(h => h.id !== id));
    setData(prev => {
      const custom = { ...prev.custom };
      delete custom[id];
      return { ...prev, custom };
    });
  }, []);

  const toggleCustomHabit = useCallback((id: string) => {
    setData(prev => ({ ...prev, custom: { ...prev.custom, [id]: !prev.custom[id] } }));
  }, []);

  const addChatMessage = useCallback((msg: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const message: ChatMessage = { ...msg, id: Date.now().toString(), timestamp: Date.now() };
    setChatMessages(prev => [...prev, message]);
    return message;
  }, []);

  const addMirrorNote = useCallback((content: string) => {
    const note: MirrorNote = { id: Date.now().toString(), content, timestamp: Date.now() };
    setMirrorNotes(prev => [...prev, note]);
    return note;
  }, []);

  const deleteMirrorNote = useCallback((id: string) => {
    setMirrorNotes(prev => prev.filter(n => n.id !== id));
  }, []);

  return {
    data, updateData, history, getWellnessScore, streak, setStreak,
    customHabits, addCustomHabit, removeCustomHabit, toggleCustomHabit,
    chatMessages, addChatMessage, setChatMessages,
    mirrorNotes, addMirrorNote, deleteMirrorNote,
  };
}
