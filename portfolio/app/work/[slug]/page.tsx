import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, ArrowLeft, Github, Globe, Video } from 'lucide-react';
import { projects } from '@/content/data/projects';

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  // Find next project for navigation
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="mx-auto max-w-3xl px-6 py-32 md:px-12">
      {/* Back link */}
      <Link
        href="/work"
        data-cursor="link"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-bone-300 hover:text-violet-glow"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All work
      </Link>

      {/* Header */}
      <header className="mt-8">
        <div className="flex items-center gap-3 font-mono text-xs text-bone-400">
          <span>{project.year}</span>
          <span>·</span>
          <span className="capitalize">{project.category}</span>
        </div>

        <h1 className="mt-4 font-serif text-display-md italic text-bone">
          <span className="mr-3">{project.emoji}</span>
          {project.title}
        </h1>

        <p className="mt-4 font-serif text-xl italic text-bone-200">
          {project.tagline}
        </p>

        {project.award && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-4 py-1.5 font-mono text-xs text-violet-glow">
            {project.award}
          </div>
        )}
      </header>

      {/* Description */}
      <div className="mt-12 font-serif text-lg leading-relaxed text-bone-100">
        <p>{project.description}</p>
      </div>

      {/* Stack */}
      <section className="mt-12">
        <h2 className="mb-4 font-mono text-[10px] uppercase tracking-widest text-violet">
          ◆ Stack
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-void-300 bg-void-100 px-3 py-1.5 font-mono text-xs text-bone-100"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Links */}
      {Object.values(project.links).some(Boolean) && (
        <section className="mt-12">
          <h2 className="mb-4 font-mono text-[10px] uppercase tracking-widest text-violet">
            ◆ Links
          </h2>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {project.links.devpost && (
              <ProjectLink href={project.links.devpost} icon={<Globe className="h-4 w-4" />} label="Devpost" />
            )}
            {project.links.github && (
              <ProjectLink href={project.links.github} icon={<Github className="h-4 w-4" />} label="GitHub" />
            )}
            {project.links.demo && (
              <ProjectLink href={project.links.demo} icon={<Globe className="h-4 w-4" />} label="Live demo" />
            )}
            {project.links.video && (
              <ProjectLink href={project.links.video} icon={<Video className="h-4 w-4" />} label="Demo video" />
            )}
          </div>
        </section>
      )}

      {/* Note about deeper case studies */}
      <div className="mt-16 rounded-2xl border border-void-300 bg-void-50 p-6">
        <p className="font-mono text-[10px] uppercase tracking-widest text-bone-400">
          ✦ Looking for the deep dive?
        </p>
        <p className="mt-3 font-sans text-sm text-bone-100">
          Long-form case study with architecture diagrams, the technical decisions, and
          what I'd do differently — coming soon. Hit me up if you want to talk about it
          in the meantime:{' '}
          <a
            href="mailto:connect.sudarshankrishnan@gmail.com"
            data-cursor="link"
            className="link-underline text-violet-glow"
          >
            connect.sudarshankrishnan@gmail.com
          </a>
        </p>
      </div>

      {/* Next project */}
      <div className="mt-24 border-t border-void-300 pt-8">
        <Link
          href={`/work/${nextProject.slug}`}
          data-cursor="view"
          data-cursor-label="next →"
          className="group block"
        >
          <p className="font-mono text-[10px] uppercase tracking-widest text-bone-400">
            Next project
          </p>
          <div className="mt-2 flex items-center justify-between">
            <h3 className="font-serif text-3xl italic text-bone group-hover:text-violet-glow">
              {nextProject.emoji} {nextProject.title}
            </h3>
            <ArrowUpRight className="h-5 w-5 text-bone-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-glow" />
          </div>
          <p className="mt-1 font-serif text-base italic text-bone-300">
            {nextProject.tagline}
          </p>
        </Link>
      </div>
    </article>
  );
}

function ProjectLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="link"
      className="group flex items-center justify-between rounded-lg border border-void-300 bg-void-50 px-4 py-3 transition-all hover:border-violet/50 hover:bg-violet/5"
    >
      <span className="flex items-center gap-3 font-sans text-sm text-bone-100">
        <span className="text-violet">{icon}</span>
        {label}
      </span>
      <ArrowUpRight className="h-3.5 w-3.5 text-bone-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
