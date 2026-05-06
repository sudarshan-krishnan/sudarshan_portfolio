'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { ArrowDownRight } from 'lucide-react';

// Dynamic import — WebGL is client-only
const ParticleHero = dynamic(
  () => import('./particle-hero').then((m) => m.ParticleHero),
  { ssr: false }
);

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* WebGL background */}
      <ParticleHero />

      {/* Subtle radial vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, rgba(10,10,11,0.4) 70%, rgba(10,10,11,0.9) 100%)',
        }}
      />

      {/* Content overlay */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 md:px-12 md:pb-24">
        {/* Top-left status pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute left-6 top-24 md:left-12 md:top-28"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet/30 bg-void/60 px-3 py-1 text-xs font-mono text-bone-100 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet" />
            </span>
            Incoming ML Engineer @ IBM · Summer 2026
          </div>
        </motion.div>

        {/* Bottom content */}
        <div className="space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-bone-300"
          >
            ML Engineer · Triple-Major @ Purdue Honors
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-display-lg italic leading-[0.95] text-bone"
          >
            I build ML systems
            <br />
            that ship —{' '}
            <span className="text-violet-glow">and occasionally sleep.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-wrap items-center gap-6 pt-4 font-mono text-xs text-bone-300"
          >
            <a
              href="#work"
              className="link-underline inline-flex items-center gap-1.5 text-bone hover:text-violet-glow transition-colors"
            >
              See selected work
              <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
            <span className="text-bone-400">·</span>
            <span>
              Press{' '}
              <kbd className="rounded border border-bone-400/30 bg-void-200 px-1.5 py-0.5 text-[10px]">
                ⌘K
              </kbd>{' '}
              for navigation
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
