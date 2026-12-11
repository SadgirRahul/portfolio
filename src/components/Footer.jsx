import { ArrowUp } from 'lucide-react';
import { profile } from '../data.js';

export default function Footer() {
  return (
    <footer className="border-t-3 border-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm sm:flex-row sm:px-8">
        <p className="font-semibold">
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <p className="font-mono text-xs text-neutral-300">Built with React, Vite & Tailwind CSS</p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-md border-2 border-paper px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition hover:bg-brut-yellow hover:text-ink"
        >
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
