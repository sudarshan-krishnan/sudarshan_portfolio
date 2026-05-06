'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  User,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  FileText,
  Sparkles,
  Wrench,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { projects } from '@/content/data/projects';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    if (href.startsWith('http') || href.startsWith('mailto:')) {
      window.open(href, '_blank');
    } else {
      router.push(href);
    }
  };

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[9000] bg-void/70 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-[20%] z-[9001] w-[92%] max-w-xl -translate-x-1/2"
          >
            <Command
              className="overflow-hidden rounded-xl border border-void-300 bg-void-100/95 shadow-2xl backdrop-blur-2xl"
              shouldFilter
            >
              <div className="flex items-center border-b border-void-300 px-4">
                <Sparkles className="h-4 w-4 text-violet" />
                <Command.Input
                  placeholder="Search pages, projects, or actions..."
                  className="w-full bg-transparent px-3 py-4 font-sans text-sm text-bone placeholder:text-bone-400 focus:outline-none"
                />
                <kbd className="ml-2 rounded border border-bone-400/30 bg-void-200 px-1.5 py-0.5 font-mono text-[10px] text-bone-300">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-[60vh] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center font-mono text-xs text-bone-300">
                  Nothing matches that. Try "studyo" or "resume".
                </Command.Empty>

                <Command.Group
                  heading="Pages"
                  className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-widest text-bone-400 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                >
                  <Item icon={<Home />} onSelect={() => go('/')}>
                    Home
                  </Item>
                  <Item icon={<Briefcase />} onSelect={() => go('/work')}>
                    All work
                  </Item>
                  <Item icon={<User />} onSelect={() => go('/about')}>
                    About
                  </Item>
                  <Item icon={<Wrench />} onSelect={() => go('/uses')}>
                    Uses
                  </Item>
                </Command.Group>

                <Command.Group
                  heading="Projects"
                  className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-widest text-bone-400 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                >
                  {projects.map((p) => (
                    <Item
                      key={p.slug}
                      icon={<span className="text-violet">{p.emoji}</span>}
                      onSelect={() => go(`/work/${p.slug}`)}
                    >
                      <span>{p.title}</span>
                      <span className="ml-auto font-mono text-[10px] text-bone-400">
                        {p.tagline}
                      </span>
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Connect"
                  className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-widest text-bone-400 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                >
                  <Item
                    icon={<Github />}
                    onSelect={() => go('https://github.com/sudarshan-krishnan')}
                  >
                    GitHub <ExternalLink className="ml-auto h-3 w-3 opacity-50" />
                  </Item>
                  <Item
                    icon={<Linkedin />}
                    onSelect={() =>
                      go('https://linkedin.com/in/sudarshankrishnan123')
                    }
                  >
                    LinkedIn <ExternalLink className="ml-auto h-3 w-3 opacity-50" />
                  </Item>
                  <Item
                    icon={<Mail />}
                    onSelect={() => go('mailto:connect.sudarshankrishnan@gmail.com')}
                  >
                    Email
                  </Item>
                </Command.Group>

                <Command.Group
                  heading="Actions"
                  className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-widest text-bone-400 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                >
                  <Item
                    icon={<Copy />}
                    onSelect={() => copy('connect.sudarshankrishnan@gmail.com')}
                  >
                    Copy email address
                  </Item>
                  <Item
                    icon={<FileText />}
                    onSelect={() => go('/resume.pdf')}
                  >
                    Download resume
                  </Item>
                </Command.Group>
              </Command.List>

              <div className="flex items-center justify-between border-t border-void-300 px-3 py-2 font-mono text-[10px] text-bone-400">
                <span>Sudarshan Krishnan</span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-bone-400/30 bg-void-200 px-1 py-0.5">↑↓</kbd>
                  navigate
                  <span className="mx-1">·</span>
                  <kbd className="rounded border border-bone-400/30 bg-void-200 px-1 py-0.5">↵</kbd>
                  select
                </span>
              </div>
            </Command>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Item({
  icon,
  children,
  onSelect,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm text-bone-100 transition-colors data-[selected=true]:bg-violet/15 data-[selected=true]:text-bone"
    >
      <span className="flex h-4 w-4 items-center justify-center text-bone-300 [&>svg]:h-4 [&>svg]:w-4">
        {icon}
      </span>
      <span className="flex flex-1 items-center gap-2">{children}</span>
    </Command.Item>
  );
}
