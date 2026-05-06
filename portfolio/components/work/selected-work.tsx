'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { featuredProjects } from '@/content/data/projects';

export function SelectedWork() {
  return (
    <section id="work" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-16 flex items-baseline justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet">
              02 / Selected Work
            </p>
            <h2 className="mt-3 font-serif text-display-md italic text-bone">
              Things I've built recently.
            </h2>
          </div>
          <Link
            href="/work"
            data-cursor="link"
            className="hidden font-mono text-xs text-bone-300 transition-colors hover:text-violet-glow md:flex md:items-center md:gap-1"
          >
            View archive <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-void-300 border-y border-void-300">
          {featuredProjects.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Link
                href={`/work/${p.slug}`}
                data-cursor="view"
                data-cursor-label="view →"
                className="group relative grid grid-cols-12 items-center gap-4 px-2 py-8 transition-colors hover:bg-void-50/50 md:py-10"
              >
                {/* Number */}
                <span className="col-span-1 font-mono text-xs text-bone-400 tabular">
                  / {String(i + 1).padStart(2, '0')}
                </span>

                {/* Title + emoji */}
                <div className="col-span-11 md:col-span-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xl">{p.emoji}</span>
                    <h3 className="font-sans text-2xl font-medium text-bone transition-colors group-hover:text-violet-glow md:text-3xl">
                      {p.title}
                    </h3>
                  </div>
                  <p className="mt-1 pl-9 font-serif text-base italic text-bone-300">
                    {p.tagline}
                  </p>
                  {p.award && (
                    <p className="mt-2 pl-9 font-mono text-[11px] text-violet-glow">
                      {p.award}
                    </p>
                  )}
                </div>

                {/* Stack tags */}
                <div className="col-span-12 hidden flex-wrap gap-1.5 md:col-span-5 md:flex">
                  {p.stack.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-void-300 bg-void-100 px-2.5 py-1 font-mono text-[10px] text-bone-300"
                    >
                      {s}
                    </span>
                  ))}
                  {p.stack.length > 4 && (
                    <span className="rounded-full px-2 py-1 font-mono text-[10px] text-bone-400">
                      +{p.stack.length - 4}
                    </span>
                  )}
                </div>

                {/* Year + arrow */}
                <div className="col-span-12 flex items-center justify-end gap-3 md:col-span-1">
                  <span className="font-mono text-xs text-bone-400">{p.year}</span>
                  <ArrowUpRight className="h-4 w-4 text-bone-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-glow" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
