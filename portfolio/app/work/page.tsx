import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/content/data/projects';

export const metadata = {
  title: 'Work',
  description: 'Every project, hackathon, and shipped thing.',
};

export default function WorkPage() {
  const grouped = {
    work: projects.filter((p) => p.category === 'work'),
    hackathon: projects.filter((p) => p.category === 'hackathon'),
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-32 md:px-12">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet">
        Archive
      </p>
      <h1 className="mt-3 font-serif text-display-lg italic text-bone">All work.</h1>
      <p className="mt-6 max-w-2xl font-sans text-base text-bone-300">
        Production ML at four companies, six hackathon projects, and a couple of
        research collaborations. Each one has its own story.
      </p>

      <div className="mt-20 space-y-20">
        <Section title="Hackathons" items={grouped.hackathon} />
        <Section title="Work" items={grouped.work} />
      </div>
    </div>
  );
}

function Section({
  title,
  items,
}: {
  title: string;
  items: typeof projects;
}) {
  return (
    <section>
      <h2 className="mb-6 font-mono text-xs uppercase tracking-widest text-violet">
        ◆ {title}
      </h2>
      <div className="divide-y divide-void-300 border-y border-void-300">
        {items.map((p) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-cursor="view"
            data-cursor-label="view"
            className="group flex items-baseline justify-between gap-4 py-5 transition-colors hover:bg-void-50/50"
          >
            <div className="flex-1">
              <div className="flex items-baseline gap-3">
                <span>{p.emoji}</span>
                <h3 className="font-sans text-xl text-bone group-hover:text-violet-glow">
                  {p.title}
                </h3>
              </div>
              <p className="ml-8 mt-1 font-serif text-sm italic text-bone-300">
                {p.tagline}
              </p>
              {p.award && (
                <p className="ml-8 mt-1 font-mono text-[10px] text-violet-glow">
                  {p.award}
                </p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-bone-400">{p.year}</span>
              <ArrowUpRight className="h-4 w-4 text-bone-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-glow" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
