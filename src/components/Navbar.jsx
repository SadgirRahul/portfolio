import { useEffect, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';
import { navLinks, profile } from '../data.js';
import ScrollProgress from './motion/ScrollProgress.jsx';
import { EASE, t } from './motion/variants.js';

export default function Navbar({ ready = true }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const reduce = useReducedMotion();

  // Highlight the link of the section currently in the middle of the screen.
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    // Slides down from above the screen shortly after the hero starts.
    <m.header
      className="fixed inset-x-0 top-0 z-50 border-b-3 border-ink bg-paper"
      initial={reduce ? false : { y: '-110%' }}
      animate={ready ? { y: 0 } : undefined}
      transition={{ duration: t(0.6), ease: EASE, delay: t(0.35) }}
    >
      <ScrollProgress />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 -rotate-3 items-center justify-center rounded-md border-3 border-ink bg-brut-yellow font-display text-sm font-bold shadow-brut-sm transition-transform group-hover:rotate-3">
            RS
          </span>
          <span className="font-display text-lg font-bold tracking-tight">{profile.name}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'true' : undefined}
              className={`rounded-md border-2 px-3 py-1.5 text-sm font-semibold transition ${
                active === link.id
                  ? 'border-ink bg-brut-yellow shadow-brut-sm'
                  : 'border-transparent hover:border-ink hover:bg-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-pink ml-3 px-4 py-2">
            <FileText className="h-4 w-4" />
            Resume
          </a>
        </div>

        <button
          type="button"
          className="icon-link h-10 w-10 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t-3 border-ink bg-paper px-5 pb-6 pt-3 md:hidden">
          <div className="overflow-hidden rounded-lg border-3 border-ink bg-white shadow-brut">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`block border-b-2 border-ink px-4 py-3 text-base font-semibold last:border-b-0 ${
                  active === link.id ? 'bg-brut-yellow' : 'hover:bg-paper'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-pink mt-4 w-full">
            <FileText className="h-4 w-4" />
            Resume
          </a>
        </div>
      )}
    </m.header>
  );
}
