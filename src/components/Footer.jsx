import { profile } from '../data.js';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <p className="font-mono text-xs">Built with React, Vite & Tailwind CSS</p>
      </div>
    </footer>
  );
}
