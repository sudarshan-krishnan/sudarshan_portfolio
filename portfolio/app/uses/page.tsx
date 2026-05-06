export const metadata = {
  title: 'Uses',
  description: 'The tools, hardware, and software I actually use.',
};

const sections = [
  {
    title: 'Editor & Dev',
    items: [
      ['VS Code', 'Default editor. GitHub Copilot + Continue for local LLMs.'],
      ['Cursor', 'For agentic refactors and bigger AI-assisted edits.'],
      ['Warp', 'Terminal. Zsh, Starship prompt, fzf for everything.'],
      ['GitHub', 'Source of truth. PRs over commits.'],
    ],
  },
  {
    title: 'ML Stack',
    items: [
      ['PyTorch', 'Default for any model that\'ll see production.'],
      ['XGBoost / CatBoost', 'For tabular. Beats deep learning more often than people admit.'],
      ['ONNX Runtime', 'For deploying quantized models to mobile and edge.'],
      ['Dask', '7–8× faster than Pandas for the BAE pipelines.'],
    ],
  },
  {
    title: 'Web Stack',
    items: [
      ['Next.js', 'App Router. Server components when they help, not for vibes.'],
      ['TypeScript', 'No exceptions.'],
      ['Tailwind', 'CSS-in-JS is dead.'],
      ['Clerk', 'Auth that actually ships in 5 minutes.'],
      ['Supabase', 'Postgres + pgvector. The real one.'],
    ],
  },
  {
    title: 'AI Infra',
    items: [
      ['Anthropic Claude', 'Best vibes for code and reasoning. Sonnet for most things.'],
      ['OpenAI', 'For embeddings and GPT-4o-mini at hackathon scale.'],
      ['Google Gemini', 'Long context wins (StudyO uses 2.5 Flash).'],
      ['Cloudinary', 'Did the entire StudyO video pipeline. No FFmpeg server. Saved my life.'],
      ['ElevenLabs', 'Voice cloning that doesn\'t sound cursed.'],
      ['Vapi', 'For real-time voice agents.'],
    ],
  },
  {
    title: 'Hardware',
    items: [
      ['MacBook Pro 14"', 'M3 Pro. Battery + ML inference is unreal.'],
      ['Keychron Q1 Pro', 'Hot-swappable, gateron jupiter browns.'],
      ['LG UltraFine 5K', 'Color-accurate, no scaling weirdness.'],
      ['AirPods Pro', 'Coding fuel.'],
    ],
  },
  {
    title: 'Other',
    items: [
      ['Notion', 'Hackathon planning, project briefs, second brain.'],
      ['Figma', 'For UI mockups before code.'],
      ['Linear', 'For when a hackathon turns into something real.'],
      ['Spotify', 'Lo-fi for grinding, hyperpop for hackathons.'],
    ],
  },
];

export default function UsesPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-32 md:px-12">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet">Uses</p>
      <h1 className="mt-3 font-serif text-display-lg italic text-bone">
        Tools I actually use.
      </h1>
      <p className="mt-6 max-w-2xl font-sans text-base text-bone-300">
        Inspired by{' '}
        <a
          href="https://uses.tech"
          target="_blank"
          data-cursor="link"
          className="link-underline text-violet-glow"
        >
          uses.tech
        </a>
        . Updated when I actually change something — not just to seem busy.
      </p>

      <div className="mt-16 space-y-16">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="mb-6 font-mono text-xs uppercase tracking-widest text-violet">
              ◆ {s.title}
            </h2>
            <div className="divide-y divide-void-300 border-y border-void-300">
              {s.items.map(([name, desc]) => (
                <div
                  key={name}
                  className="grid grid-cols-1 gap-2 py-4 md:grid-cols-[200px_1fr] md:gap-8"
                >
                  <p className="font-sans text-base text-bone">{name}</p>
                  <p className="font-sans text-sm text-bone-300">{desc}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
