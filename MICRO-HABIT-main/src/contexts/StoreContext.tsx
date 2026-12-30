import { createContext, useContext, ReactNode } from 'react';
import { useHabitStore } from '@/hooks/useHabitStore';

type StoreType = ReturnType<typeof useHabitStore>;
const StoreContext = createContext<StoreType | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const store = useHabitStore();
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
