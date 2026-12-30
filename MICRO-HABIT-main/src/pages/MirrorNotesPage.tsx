import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';
import { PenLine, Trash2, Sparkles, ArrowLeft, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getReflectiveQuestion } from '@/lib/ai-responses';

export default function MirrorNotesPage() {
  const { mirrorNotes, addMirrorNote, deleteMirrorNote } = useStore();
  const navigate = useNavigate();
  const [noteInput, setNoteInput] = useState('');
  const [aiResponses, setAiResponses] = useState<Record<string, string>>({});

  const handleAddNote = () => {
    if (!noteInput.trim()) return;
    const note = addMirrorNote(noteInput.trim());
    const aiReply = getReflectiveQuestion(noteInput);
    setAiResponses(prev => ({ ...prev, [note.id]: aiReply }));
    setNoteInput('');
  };

  const prompts = [
    "What made me smile today? 😊",
    "What am I grateful for? 🙏",
    "How am I really feeling? 💭",
    "What's weighing on my mind? 🌧️",
    "What would I tell my best friend? 💚",
  ];

  return (
    <div className="px-4 pt-6 pb-4 max-w-2xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-xl glass">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">Mirror Notes <PenLine size={20} className="text-primary" /></h1>
          <p className="text-xs text-muted-foreground">Reflect, release, grow 🪞</p>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {prompts.map((p, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setNoteInput(p)}
            className="px-3 py-2 rounded-xl glass text-xs font-medium hover:shadow-card transition-all"
          >
            {p}
          </motion.button>
        ))}
      </div>

      {/* Input */}
      <div className="glass rounded-2xl p-4 space-y-3">
        <textarea
          value={noteInput}
          onChange={e => setNoteInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleAddNote(); } }}
          placeholder="What's on your mind right now? Write freely..."
          className="w-full bg-muted/50 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none min-h-[100px]"
        />
        <div className="flex justify-between items-center">
          <p className="text-[10px] text-muted-foreground">Press Enter to save · Shift+Enter for new line</p>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleAddNote}
            disabled={!noteInput.trim()}
            className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-40 transition-opacity flex items-center gap-2"
          >
            <Send size={14} /> Save Note
          </motion.button>
        </div>
      </div>

      {/* Notes List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-muted-foreground">{mirrorNotes.length} Notes</h3>
        <AnimatePresence>
          {[...mirrorNotes].reverse().map(note => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass rounded-xl p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="text-sm leading-relaxed">{note.content}</p>
                  <p className="text-[10px] text-muted-foreground mt-1.5">
                    {new Date(note.timestamp).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} · {new Date(note.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <button
                  onClick={() => deleteMirrorNote(note.id)}
                  className="text-muted-foreground hover:text-destructive transition-colors p-1.5 rounded-lg hover:bg-destructive/10"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              {/* AI Response */}
              {(aiResponses[note.id] || note.aiResponse) && (
                <div className="bg-primary/5 rounded-lg p-3 flex items-start gap-2">
                  <Sparkles size={14} className="text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-muted-foreground leading-relaxed">{aiResponses[note.id] || note.aiResponse}</p>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {mirrorNotes.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 space-y-3">
            <p className="text-4xl">🪞</p>
            <p className="text-sm text-muted-foreground">No notes yet. Start by writing what's on your mind!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
