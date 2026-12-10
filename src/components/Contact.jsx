import { useState } from 'react';
import { Mail, Copy, Check, FileText } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { profile } from '../data.js';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './BrandIcons.jsx';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="card relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
          <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-[520px] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative">
            <p className="font-mono text-sm text-accent">
              06 <span className="text-slate-600">/</span> Contact
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Let's build something together
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-slate-400">
              I'm looking for software engineering internships where I can work on real products. If you have a role or a
              project in mind, my inbox is open.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Mail className="h-4 w-4" />
                {profile.email}
              </a>
              <button type="button" onClick={copyEmail} className="btn-ghost" aria-live="polite">
                {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
                <FileText className="h-4 w-4" />
                Resume
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center gap-3">
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="GitHub">
                <GithubIcon />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="icon-link" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
              <a href={profile.links.leetcode} target="_blank" rel="noreferrer" className="icon-link" aria-label="LeetCode">
                <LeetcodeIcon />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
