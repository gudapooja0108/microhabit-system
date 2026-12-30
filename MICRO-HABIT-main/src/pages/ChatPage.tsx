import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/contexts/StoreContext';
import { generateAIResponse } from '@/lib/ai-responses';
import { Send, Sparkles, Heart, Frown, HelpCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const quickActions = [
  { label: 'Motivate me 💪', message: 'Motivate me!', icon: Sparkles },
  { label: 'I feel low 💙', message: "I'm feeling low today", icon: Frown },
  { label: 'My progress 📊', message: "How's my progress?", icon: Heart },
  { label: 'Help ❓', message: 'What can you help me with?', icon: HelpCircle },
];

export default function ChatPage() {
  const { data, chatMessages, addChatMessage } = useStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    addChatMessage({ role: 'user', content: text.trim() });
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(text, data);
      addChatMessage({ role: 'assistant', content: response });
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)] max-w-lg mx-auto">
      {/* Header */}
      <div className="px-4 pt-6 pb-3">
        <h1 className="text-2xl font-bold">AI Companion 💚</h1>
        <p className="text-sm text-muted-foreground">Your personal wellness friend</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 space-y-3">
        {chatMessages.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <div className="text-5xl mb-4">🌿</div>
            <p className="text-lg font-semibold">Hey there, friend!</p>
            <p className="text-sm text-muted-foreground mt-1">I'm your wellness companion. Talk to me about anything!</p>
          </motion.div>
        )}

        {chatMessages.map((msg, i) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.2 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground rounded-br-md'
                  : 'glass rounded-bl-md'
              }`}
            >
              {msg.role === 'assistant' ? (
                <div className="prose prose-sm max-w-none"><ReactMarkdown>{msg.content}</ReactMarkdown></div>
              ) : (
                msg.content
              )}
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="glass px-4 py-3 rounded-2xl rounded-bl-md">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce_gentle" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce_gentle" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce_gentle" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick Actions */}
      {chatMessages.length < 3 && (
        <div className="px-4 py-2 flex gap-2 overflow-x-auto">
          {quickActions.map(qa => (
            <button
              key={qa.label}
              onClick={() => sendMessage(qa.message)}
              className="glass px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap hover:shadow-card transition-shadow"
            >
              {qa.label}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3">
        <div className="flex gap-2 items-end">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
            placeholder="Talk to me..."
            className="flex-1 bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => sendMessage(input)}
            disabled={!input.trim()}
            className="p-3 rounded-xl bg-primary text-primary-foreground disabled:opacity-40 transition-opacity"
          >
            <Send size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
