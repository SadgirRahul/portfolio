import { useState } from 'react';
import { Mail, Copy, Check, FileText } from 'lucide-react';
import { Reveal, Item } from './motion/Reveal.jsx';
import { profile } from '../data.js';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './BrandIcons.jsx';

// A chunky eight-point star, used as decoration.
function Star({ className, fill }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M50 4 L60 32 L88 22 L72 47 L96 62 L66 66 L68 96 L50 74 L32 96 L34 66 L4 62 L28 47 L12 22 L40 32 Z"
        fill={fill}
        stroke="#111111"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
    <section id="contact" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* The card scales in; its label, heading, text, each button and each
            icon then fade up in turn, and the two stars pop on last. */}
        <Reveal variant="scaleIn" stagger={0.08} delayChildren={0.15} className="relative">
          <div className="relative overflow-hidden rounded-2xl border-3 border-ink bg-brut-yellow px-6 py-14 text-center shadow-brut-xl sm:px-12 sm:py-20">
            <div className="dot-bg pointer-events-none absolute inset-0" />

            <div className="relative">
              <Item>
                <span className="inline-flex items-center gap-2 rounded-md border-3 border-ink bg-ink px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-brut-yellow">
                  06 <span aria-hidden="true">/</span> Contact
                </span>
              </Item>
              <Item as="h2" className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
                Let's build something together
              </Item>
              <Item variant="drawX" className="mx-auto mt-4 h-[5px] w-20 rounded-full bg-ink" aria-hidden="true" />
              <Item as="p" className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
                I'm looking for software engineering internships where I can work on real products. If you have a role
                or a project in mind, my inbox is open.
              </Item>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Item className="max-w-full">
                  <a href={`mailto:${profile.email}`} className="btn-ghost max-w-full break-all">
                    <Mail className="h-4 w-4 flex-none" />
                    {profile.email}
                  </a>
                </Item>
                <Item>
                  <button type="button" onClick={copyEmail} className="btn-pink" aria-live="polite">
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied ? 'Copied' : 'Copy email'}
                  </button>
                </Item>
                <Item>
                  <a href={profile.resume} target="_blank" rel="noreferrer" className="btn bg-brut-blue">
                    <FileText className="h-4 w-4" />
                    Resume
                  </a>
                </Item>
              </div>

              <div className="mt-8 flex items-center justify-center gap-3">
                <Item>
                  <a href={profile.links.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="GitHub">
                    <GithubIcon />
                  </a>
                </Item>
                <Item>
                  <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="icon-link" aria-label="LinkedIn">
                    <LinkedinIcon />
                  </a>
                </Item>
                <Item>
                  <a href={profile.links.leetcode} target="_blank" rel="noreferrer" className="icon-link" aria-label="LeetCode">
                    <LeetcodeIcon />
                  </a>
                </Item>
              </div>
            </div>
          </div>

          <Item variant="pop" className="absolute -left-4 -top-8 z-10 sm:-left-8">
            <Star className="block h-16 w-16 -rotate-12 sm:h-24 sm:w-24" fill="#ff90bc" />
          </Item>
          <Item variant="pop" className="absolute -bottom-8 -right-3 z-10 sm:-right-6">
            <Star className="block h-14 w-14 rotate-12 sm:h-20 sm:w-20" fill="#88c9ff" />
          </Item>
        </Reveal>
      </div>
    </section>
  );
}
