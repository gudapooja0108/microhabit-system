import { motion } from 'framer-motion';
import { Home, Droplets, MessageCircle, BarChart3, Wind, PenLine } from 'lucide-react';
import { useLocation, useNavigate, Outlet } from 'react-router-dom';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/habits', icon: Droplets, label: 'Habits' },
  { path: '/chat', icon: MessageCircle, label: 'Chat' },
  { path: '/relax', icon: Wind, label: 'Relax' },
  { path: '/mirror', icon: PenLine, label: 'Notes' },
  { path: '/stats', icon: BarChart3, label: 'Stats' },
];

export default function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 pb-20 overflow-y-auto">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-screen-xl mx-auto"
        >
          <Outlet />
        </motion.div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 glass border-t border-border/50 z-50">
        <div className="max-w-screen-xl mx-auto flex justify-around items-center py-2 px-2">
          {navItems.map(item => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center gap-0.5 py-1.5 px-2 sm:px-3 rounded-xl transition-all duration-200"
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={`p-1.5 rounded-xl transition-colors ${active ? 'bg-primary/10' : ''}`}
                >
                  <item.icon
                    size={20}
                    className={`transition-colors ${active ? 'text-primary' : 'text-muted-foreground'}`}
                  />
                </motion.div>
                <span className={`text-[10px] font-medium transition-colors ${active ? 'text-primary' : 'text-muted-foreground'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
