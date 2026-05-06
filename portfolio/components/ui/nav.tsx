'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '/', label: 'Index' },
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/uses', label: 'Uses' },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-void-300/50 bg-void/70 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        <Link
          href="/"
          data-cursor="link"
          className="group flex items-center gap-2 font-mono text-sm text-bone"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-violet/30 bg-violet/10 font-sans text-xs font-bold text-violet-glow transition-all group-hover:bg-violet/20">
            SK
          </span>
          <span className="hidden md:inline">sudarshan krishnan</span>
        </Link>

        <ul className="flex items-center gap-1">
          {links.map((link) => {
            const active =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  data-cursor="link"
                  className={`relative rounded-md px-3 py-1.5 font-mono text-xs transition-colors md:text-sm ${
                    active ? 'text-bone' : 'text-bone-300 hover:text-bone'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-md bg-void-200/80"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.nav>
  );
}
