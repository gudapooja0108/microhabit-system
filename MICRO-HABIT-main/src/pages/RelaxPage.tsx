import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Sparkles, Pause, Play, RotateCcw, Gamepad2, Heart, Zap } from 'lucide-react';

const suggestions = [
  "Take 5 deep breaths and notice how your body feels 🌬️",
  "Close your eyes for 30 seconds and just listen 🎧",
  "Stretch your arms above your head and hold for 10 seconds 🧘",
  "Think of 3 things you're grateful for right now 🙏",
  "Place your hand on your heart and take 3 slow breaths ❤️",
  "Look away from the screen at something far away for 20 seconds 👀",
  "Smile big for 10 seconds — it actually helps! 😊",
  "Clench your fists tight for 5 seconds, then release 🤲",
];

export default function RelaxPage() {
  const [activeMode, setActiveMode] = useState<'breathe' | 'games' | 'tips'>('breathe');

  return (
    <div className="px-4 pt-6 pb-4 max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Relax & Recharge 🌿</h1>
        <p className="text-sm text-muted-foreground">Take a moment for yourself</p>
      </div>

      <div className="flex gap-2">
        {[
          { key: 'breathe' as const, icon: Wind, label: 'Breathe' },
          { key: 'games' as const, icon: Gamepad2, label: 'Games' },
          { key: 'tips' as const, icon: Sparkles, label: 'Tips' },
        ].map(m => (
          <button
            key={m.key}
            onClick={() => setActiveMode(m.key)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeMode === m.key ? 'bg-primary text-primary-foreground' : 'glass text-muted-foreground'
            }`}
          >
            <m.icon size={16} /> {m.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeMode === 'breathe' && <BreathingExercise key="breathe" />}
        {activeMode === 'games' && <MiniGames key="games" />}
        {activeMode === 'tips' && <StressTips key="tips" />}
      </AnimatePresence>
    </div>
  );
}

function BreathingExercise() {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [breathCount, setBreathCount] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (!active) return;
    let step = 0;
    const cycle = () => {
      const phases: Array<'inhale' | 'hold' | 'exhale'> = ['inhale', 'hold', 'exhale'];
      const p = phases[step % 3];
      setPhase(p);
      if (p === 'exhale') setBreathCount(prev => prev + 1);
      step++;
    };
    cycle();
    intervalRef.current = setInterval(cycle, 4000);
    return () => clearInterval(intervalRef.current);
  }, [active]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-8">
      <div className="relative w-48 h-48 flex items-center justify-center mb-8">
        <motion.div
          className="absolute inset-0 rounded-full bg-primary/10"
          animate={active ? {
            scale: phase === 'inhale' ? 1.3 : phase === 'hold' ? 1.3 : 1,
            opacity: phase === 'inhale' ? 0.8 : phase === 'hold' ? 0.6 : 0.3,
          } : {}}
          transition={{ duration: 3.5, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute inset-4 rounded-full bg-primary/20"
          animate={active ? {
            scale: phase === 'inhale' ? 1.2 : phase === 'hold' ? 1.2 : 1,
          } : {}}
          transition={{ duration: 3.5, ease: 'easeInOut' }}
        />
        <div className="relative z-10 text-center">
          <p className="text-3xl mb-1">{active ? (phase === 'inhale' ? '🌬️' : phase === 'hold' ? '✨' : '😮‍💨') : '🧘'}</p>
          <p className="text-sm font-bold capitalize text-primary">{active ? phase : 'Ready?'}</p>
        </div>
      </div>

      {active && (
        <p className="text-sm font-semibold text-muted-foreground mb-3">Breaths completed: {breathCount} 🌟</p>
      )}

      <button
        onClick={() => { setActive(!active); if (active) setBreathCount(0); }}
        className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow transition-all"
      >
        {active ? 'Stop' : 'Start Breathing'}
      </button>
      {active && <p className="text-xs text-muted-foreground mt-3">4s inhale · 4s hold · 4s exhale</p>}
    </motion.div>
  );
}

// ---- Mini Games ----
function MiniGames() {
  const [game, setGame] = useState<'none' | 'memory' | 'bubble' | 'color'>('none');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
      {game === 'none' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { key: 'memory' as const, emoji: '🧠', title: 'Memory Match', desc: 'Find matching pairs', color: 'bg-lavender' },
            { key: 'bubble' as const, emoji: '🫧', title: 'Bubble Pop', desc: 'Tap bubbles to relax', color: 'bg-sky' },
            { key: 'color' as const, emoji: '🎨', title: 'Color Zen', desc: 'Tap the right color', color: 'bg-peach' },
          ].map(g => (
            <motion.button
              key={g.key}
              whileTap={{ scale: 0.95 }}
              onClick={() => setGame(g.key)}
              className={`${g.color} rounded-xl p-6 text-left space-y-2`}
            >
              <span className="text-3xl">{g.emoji}</span>
              <p className="text-sm font-bold">{g.title}</p>
              <p className="text-xs text-muted-foreground">{g.desc}</p>
            </motion.button>
          ))}
        </div>
      )}

      {game !== 'none' && (
        <button onClick={() => setGame('none')} className="text-sm font-semibold text-primary flex items-center gap-1">
          ← Back to games
        </button>
      )}

      {game === 'memory' && <MemoryGame />}
      {game === 'bubble' && <BubblePop />}
      {game === 'color' && <ColorZen />}
    </motion.div>
  );
}

function MemoryGame() {
  const emojis = ['🌸', '🌊', '🌙', '🦋', '🌿', '⭐'];
  const [cards, setCards] = useState<{ emoji: string; flipped: boolean; matched: boolean }[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const initGame = useCallback(() => {
    const shuffled = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map(emoji => ({ emoji, flipped: false, matched: false }));
    setCards(shuffled);
    setFlippedIndices([]);
    setMoves(0);
  }, []);

  useEffect(() => { initGame(); }, [initGame]);

  const handleFlip = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].flipped || cards[index].matched) return;
    
    const newCards = [...cards];
    newCards[index].flipped = true;
    const newFlipped = [...flippedIndices, index];
    setCards(newCards);
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      if (newCards[newFlipped[0]].emoji === newCards[newFlipped[1]].emoji) {
        newCards[newFlipped[0]].matched = true;
        newCards[newFlipped[1]].matched = true;
        setCards([...newCards]);
        setFlippedIndices([]);
      } else {
        setTimeout(() => {
          newCards[newFlipped[0]].flipped = false;
          newCards[newFlipped[1]].flipped = false;
          setCards([...newCards]);
          setFlippedIndices([]);
        }, 800);
      }
    }
  };

  const allMatched = cards.length > 0 && cards.every(c => c.matched);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm font-semibold">Moves: {moves}</p>
        <button onClick={initGame} className="text-xs font-semibold text-primary flex items-center gap-1"><RotateCcw size={12} /> Reset</button>
      </div>
      <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
        {cards.map((card, i) => (
          <motion.button
            key={i}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleFlip(i)}
            className={`aspect-square rounded-xl text-2xl flex items-center justify-center transition-all ${
              card.flipped || card.matched ? 'bg-primary/10 shadow-soft' : 'glass'
            } ${card.matched ? 'opacity-60' : ''}`}
          >
            {card.flipped || card.matched ? card.emoji : '?'}
          </motion.button>
        ))}
      </div>
      {allMatched && (
        <motion.p initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center text-sm font-bold text-primary">
          🎉 You did it in {moves} moves!
        </motion.p>
      )}
    </div>
  );
}

function BubblePop() {
  const [bubbles, setBubbles] = useState<{ id: number; x: number; y: number; size: number; color: string }[]>([]);
  const [score, setScore] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setBubbles(prev => {
        if (prev.length > 15) return prev;
        const colors = ['hsl(200, 60%, 75%)', 'hsl(260, 40%, 80%)', 'hsl(152, 35%, 70%)', 'hsl(20, 60%, 80%)', 'hsl(350, 50%, 80%)'];
        return [...prev, {
          id: Date.now() + Math.random(),
          x: Math.random() * 80 + 10,
          y: Math.random() * 80 + 10,
          size: Math.random() * 30 + 30,
          color: colors[Math.floor(Math.random() * colors.length)],
        }];
      });
    }, 600);
    return () => clearInterval(interval);
  }, []);

  const popBubble = (id: number) => {
    setBubbles(prev => prev.filter(b => b.id !== id));
    setScore(prev => prev + 1);
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <p className="text-sm font-semibold">Score: {score} 🫧</p>
        <button onClick={() => { setBubbles([]); setScore(0); }} className="text-xs font-semibold text-primary flex items-center gap-1"><RotateCcw size={12} /> Reset</button>
      </div>
      <div ref={containerRef} className="relative glass rounded-xl h-64 overflow-hidden">
        <AnimatePresence>
          {bubbles.map(b => (
            <motion.button
              key={b.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.8 }}
              exit={{ scale: 1.5, opacity: 0 }}
              whileTap={{ scale: 0.5 }}
              onClick={() => popBubble(b.id)}
              className="absolute rounded-full"
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                width: b.size,
                height: b.size,
                backgroundColor: b.color,
              }}
            />
          ))}
        </AnimatePresence>
        {bubbles.length === 0 && (
          <p className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">Bubbles incoming... 🫧</p>
        )}
      </div>
    </div>
  );
}

function ColorZen() {
  const colors = [
    { name: 'Sage', hsl: 'hsl(152, 35%, 50%)' },
    { name: 'Sky', hsl: 'hsl(200, 60%, 55%)' },
    { name: 'Peach', hsl: 'hsl(20, 50%, 65%)' },
    { name: 'Lavender', hsl: 'hsl(260, 30%, 60%)' },
  ];
  const [target, setTarget] = useState(0);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [shuffled, setShuffled] = useState<number[]>([0, 1, 2, 3]);

  const newRound = () => {
    setTarget(Math.floor(Math.random() * colors.length));
    setShuffled([...Array(4).keys()].sort(() => Math.random() - 0.5));
    setWrong(false);
  };

  useEffect(() => { newRound(); }, []);

  const handlePick = (idx: number) => {
    if (idx === target) {
      setScore(prev => prev + 1);
      newRound();
    } else {
      setWrong(true);
      setTimeout(() => setWrong(false), 500);
    }
  };

  return (
    <div className="space-y-4 text-center">
      <p className="text-sm font-semibold">Score: {score} 🎨</p>
      <motion.div
        animate={wrong ? { x: [-5, 5, -5, 5, 0] } : {}}
        transition={{ duration: 0.3 }}
      >
        <p className="text-lg font-bold mb-4">Tap: <span style={{ color: colors[target].hsl }}>{colors[target].name}</span></p>
      </motion.div>
      <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
        {shuffled.map(i => (
          <motion.button
            key={i}
            whileTap={{ scale: 0.9 }}
            onClick={() => handlePick(i)}
            className="h-20 rounded-xl shadow-soft transition-all"
            style={{ backgroundColor: colors[i].hsl }}
          />
        ))}
      </div>
    </div>
  );
}

function StressTips() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3 py-4">
      {suggestions.map((tip, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="glass rounded-xl p-4"
        >
          <p className="text-sm font-medium">{tip}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
