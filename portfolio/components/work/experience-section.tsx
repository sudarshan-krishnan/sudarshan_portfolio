'use client';

import { motion } from 'framer-motion';
import { experience } from '@/content/data/experience';

export function ExperienceSection() {
  return (
    <section className="relative border-y border-void-300 bg-void-50 py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16 flex items-baseline justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet">
              01 / Experience
            </p>
            <h2 className="mt-3 font-serif text-display-md italic text-bone">
              Where I've shipped.
            </h2>
          </div>
          <span className="hidden font-mono text-xs text-bone-300 md:block">
            2023 → 2026
          </span>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-violet/40 via-violet/20 to-transparent md:left-[140px]" />

          <div className="space-y-12">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative grid grid-cols-1 gap-4 pl-8 md:grid-cols-[140px_1fr] md:gap-12 md:pl-0"
              >
                {/* Timeline node */}
                <div className="absolute left-[-5px] top-2 h-[10px] w-[10px] rounded-full bg-violet shadow-[0_0_20px_rgba(124,92,255,0.6)] md:left-[135px]" />

                {/* Date */}
                <div className="font-mono text-xs text-bone-300 md:text-right md:pr-8">
                  <div>{exp.period}</div>
                  <div className="text-bone-400">{exp.location}</div>
                </div>

                {/* Content */}
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="font-sans text-2xl font-medium text-bone">
                      {exp.company}
                    </h3>
                    {exp.status === 'incoming' && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/40 bg-violet/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-violet-glow">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet" />
                        Incoming
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-sm text-bone-300">{exp.role}</p>

                  <ul className="mt-4 space-y-2">
                    {exp.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-sm leading-relaxed text-bone-100"
                      >
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-violet/60" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
