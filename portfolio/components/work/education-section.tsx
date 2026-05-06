'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award, Users } from 'lucide-react';

const honors = [
  { label: 'Triple Major', detail: 'CS · Data Science · Mathematics' },
  { label: 'Honors Program', detail: 'Purdue Honors · Class of 2027' },
  { label: 'GPA', detail: '3.82 (Data Sci) · 3.71 (CS)' },
  { label: "Dean's List", detail: 'Spring 2023 · Honors List' },
  { label: 'President', detail: 'Honors Association for Scholarly Excellence' },
  { label: 'Senator', detail: 'Purdue Student Government' },
];

export function EducationSection() {
  return (
    <section className="relative border-t border-void-300 py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet">
            04 / Academia
          </p>
          <h2 className="mt-3 font-serif text-display-md italic text-bone">
            Three majors, one focus.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Big education card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-void-300 bg-gradient-to-br from-void-100 to-void-50 p-8"
          >
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-violet/10 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-violet">
                <GraduationCap className="h-3.5 w-3.5" />
                Aug 2023 — May 2027
              </div>

              <h3 className="mt-4 font-serif text-4xl italic text-bone">
                Purdue University
              </h3>
              <p className="mt-1 font-mono text-sm text-bone-300">
                West Lafayette, IN · Honors Program
              </p>

              <div className="mt-8 space-y-3">
                <DegreeRow degree="B.S. Computer Science" concentration="Artificial Intelligence" gpa="3.71" />
                <DegreeRow degree="B.S. Data Science & Applied Statistics" concentration="Machine Learning" gpa="3.82" />
                <DegreeRow degree="B.S. Mathematics" concentration="—" gpa="—" />
              </div>

              <p className="mt-6 font-mono text-[11px] text-bone-400">
                + Minor in Mathematics · Certificate in Business & Economics Data Analytics
              </p>
            </div>
          </motion.div>

          {/* Honors grid */}
          <div className="grid grid-cols-2 gap-3">
            {honors.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex flex-col justify-between rounded-xl border border-void-300 bg-void-50 p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-violet">
                  {h.label}
                </p>
                <p className="mt-2 font-sans text-sm text-bone">{h.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DegreeRow({
  degree,
  concentration,
  gpa,
}: {
  degree: string;
  concentration: string;
  gpa: string;
}) {
  return (
    <div className="flex items-baseline justify-between border-b border-void-300 pb-3 last:border-0">
      <div>
        <p className="font-sans text-sm text-bone">{degree}</p>
        {concentration !== '—' && (
          <p className="font-mono text-[11px] text-bone-400">→ {concentration}</p>
        )}
      </div>
      <span className="font-mono text-xs text-violet-glow tabular">{gpa}</span>
    </div>
  );
}
