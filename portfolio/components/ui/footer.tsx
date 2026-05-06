'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative border-t border-void-300 bg-void-50">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <h3 className="font-serif text-3xl italic text-bone">
              Let's build something
              <br />
              <span className="text-violet-glow">that matters.</span>
            </h3>
            <p className="mt-4 max-w-md font-sans text-sm text-bone-300">
              Open to ML engineering full-time conversations for May 2027.
              Always down to talk shop on quantization, RAG, or hackathon ideas.
            </p>
            <a
              href="mailto:connect.sudarshankrishnan@gmail.com"
              data-cursor="link"
              className="link-underline mt-6 inline-block font-mono text-sm text-bone hover:text-violet-glow"
            >
              connect.sudarshankrishnan@gmail.com
            </a>
          </div>

          {/* Sitemap */}
          <div className="md:col-span-3">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-bone-400">
              Sitemap
            </p>
            <ul className="space-y-2 font-sans text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/work', label: 'All work' },
                { href: '/about', label: 'About' },
                { href: '/uses', label: 'Uses' },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    data-cursor="link"
                    className="text-bone-100 transition-colors hover:text-violet-glow"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-4">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-bone-400">
              Elsewhere
            </p>
            <ul className="space-y-3 font-sans text-sm">
              <SocialLink
                href="https://github.com/sudarshan-krishnan"
                icon={<Github className="h-4 w-4" />}
                label="GitHub"
                handle="@sudarshan-krishnan"
              />
              <SocialLink
                href="https://linkedin.com/in/sudarshankrishnan123"
                icon={<Linkedin className="h-4 w-4" />}
                label="LinkedIn"
                handle="sudarshankrishnan123"
              />
              <SocialLink
                href="/resume.pdf"
                icon={<FileText className="h-4 w-4" />}
                label="Resume"
                handle="PDF"
              />
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-3 border-t border-void-300 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[11px] text-bone-400">
            © 2026 Sudarshan Krishnan · Built with Next.js, R3F, and an unreasonable amount of caffeine.
          </p>
          <p className="font-mono text-[11px] text-bone-400">
            Press{' '}
            <kbd className="rounded border border-bone-400/30 bg-void-200 px-1 py-0.5">⌘K</kbd>{' '}
            anywhere to navigate.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  icon,
  label,
  handle,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  handle: string;
}) {
  return (
    <li>
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel="noopener noreferrer"
        data-cursor="link"
        className="group flex items-center justify-between gap-4 text-bone-100 transition-colors hover:text-violet-glow"
      >
        <span className="flex items-center gap-3">
          <span className="text-bone-400 group-hover:text-violet-glow">{icon}</span>
          {label}
        </span>
        <span className="font-mono text-[11px] text-bone-400">{handle}</span>
      </a>
    </li>
  );
}
