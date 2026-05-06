'use client';

import { useChat } from 'ai/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, RefreshCw } from 'lucide-react';
import { useEffect, useRef } from 'react';

const SUGGESTED_PROMPTS = [
  "What's his most technically impressive project?",
  'Why should IBM rehire him full-time?',
  'Compare him to the average CS student.',
  'Roast his portfolio.',
];

export function ChatSection() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    setMessages,
    append,
    error,
  } = useChat({
    api: '/api/chat',
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages]);

  const sendPrompt = (prompt: string) => {
    append({ role: 'user', content: prompt });
  };

  return (
    <section className="relative border-t border-void-300 py-24">
      <div className="mx-auto max-w-4xl px-6 md:px-12">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet">
            03 / Ask Anything
          </p>
          <h2 className="mt-3 font-serif text-display-md italic text-bone">
            An AI that actually knows him.
          </h2>
          <p className="mt-3 max-w-2xl font-sans text-base text-bone-300">
            Ask about his projects, his stack, his work history, or just have it{' '}
            <span className="text-violet-glow">roast this portfolio</span>. Powered by Claude
            with grounded context — no hallucinations.
          </p>
        </div>

        {/* Chat container */}
        <div className="overflow-hidden rounded-2xl border border-void-300 bg-void-50/60 backdrop-blur-md">
          {/* Header strip */}
          <div className="flex items-center justify-between border-b border-void-300 bg-void-100/50 px-5 py-3">
            <div className="flex items-center gap-2 font-mono text-xs text-bone-300">
              <Sparkles className="h-3.5 w-3.5 text-violet" />
              <span>ask-sudarshan-bot</span>
              <span className="ml-1 inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                <span className="text-emerald-400">live</span>
              </span>
            </div>
            {messages.length > 0 && (
              <button
                onClick={() => setMessages([])}
                data-cursor="link"
                className="flex items-center gap-1.5 font-mono text-xs text-bone-400 transition-colors hover:text-bone"
              >
                <RefreshCw className="h-3 w-3" />
                clear
              </button>
            )}
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="min-h-[280px] max-h-[480px] overflow-y-auto px-5 py-6"
          >
            {messages.length === 0 ? (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-violet/10">
                  <Sparkles className="h-5 w-5 text-violet" />
                </div>
                <p className="font-serif text-lg italic text-bone-100">
                  Ask me anything about Sudarshan.
                </p>
                <p className="mt-1 font-mono text-xs text-bone-400">
                  Or pick a starter prompt below.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {m.role === 'assistant' && (
                      <div className="mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-violet/15">
                        <Sparkles className="h-3.5 w-3.5 text-violet-glow" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-violet/15 text-bone'
                          : 'bg-void-100 text-bone-100'
                      }`}
                    >
                      <div className="whitespace-pre-wrap">{m.content}</div>
                    </div>
                  </motion.div>
                ))}
                {isLoading && messages[messages.length - 1]?.role === 'user' && (
                  <div className="flex items-center gap-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-violet/15">
                      <Sparkles className="h-3.5 w-3.5 animate-pulse text-violet-glow" />
                    </div>
                    <div className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet/60 [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet/60 [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet/60" />
                    </div>
                  </div>
                )}
                {error && (
                  <div className="rounded-lg border border-red-500/30 bg-red-500/5 p-3 font-mono text-xs text-red-300">
                    Something broke. Try again, or email connect.sudarshankrishnan@gmail.com
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Suggested prompts */}
          <AnimatePresence>
            {messages.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="border-t border-void-300 px-5 py-4"
              >
                <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-bone-400">
                  Try one of these
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_PROMPTS.map((p) => (
                    <button
                      key={p}
                      onClick={() => sendPrompt(p)}
                      data-cursor="link"
                      className="rounded-full border border-void-300 bg-void-100 px-3 py-1.5 font-sans text-xs text-bone-100 transition-all hover:border-violet/50 hover:bg-violet/10 hover:text-bone"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Input */}
          <form
            id="chat-form"
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-void-300 bg-void-100/50 px-3 py-3"
          >
            <input
              value={input}
              onChange={handleInputChange}
              placeholder="Ask anything..."
              disabled={isLoading}
              className="flex-1 bg-transparent px-3 py-2 font-sans text-sm text-bone placeholder:text-bone-400 focus:outline-none disabled:opacity-50"
              data-cursor="text"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              data-cursor="link"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet text-bone transition-all hover:bg-violet-glow disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        <p className="mt-4 text-center font-mono text-[10px] text-bone-400">
          Rate-limited to 10 messages/hour. Powered by Claude Sonnet 4.
        </p>
      </div>
    </section>
  );
}
