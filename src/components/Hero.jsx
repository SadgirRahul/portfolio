import { ArrowRight, Download, MapPin } from 'lucide-react';
import { profile } from '../data.js';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './BrandIcons.jsx';

const S = ({ children }) => <span className="text-emerald-300">{children}</span>;
const K = ({ children }) => <span className="text-slate-300">{children}</span>;
const P = ({ children }) => <span className="text-slate-500">{children}</span>;

function CodeCard() {
  const lines = [
    <>
      <span className="text-violet-300">const</span> <span className="text-sky-300">rahul</span> <P>=</P> <P>{'{'}</P>
    </>,
    <>
      {'  '}<K>role</K><P>:</P> <S>'{profile.role}'</S><P>,</P>
    </>,
    <>
      {'  '}<K>stack</K><P>: [</P><S>'React'</S><P>, </P><S>'Node.js'</S><P>, </P><S>'Python'</S><P>],</P>
    </>,
    <>
      {'  '}<K>building</K><P>:</P> <S>'Smart SDLC'</S><P>,</P>
    </>,
    <>
      {'  '}<K>basedIn</K><P>:</P> <S>'{profile.location}'</S><P>,</P>
    </>,
    <>
      {'  '}<K>openTo</K><P>:</P> <S>'SDE internships'</S><P>,</P>
    </>,
    <>
      <P>{'};'}</P>
    </>,
  ];

  return (
    <div className="card relative overflow-hidden shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400/70" />
        <span className="h-3 w-3 rounded-full bg-amber-300/70" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
        <span className="ml-3 font-mono text-xs text-slate-500">rahul.js</span>
      </div>
      <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-7 sm:text-sm">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="mr-5 w-4 flex-none select-none text-right text-slate-600">{i + 1}</span>
            <code className="flex-none whitespace-pre">{line}</code>
          </div>
        ))}
      </pre>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      {/* background */}
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.status}
          </div>

          <p className="mt-6 font-mono text-sm text-slate-400">Hi, I'm</p>
          <h1 className="mt-2 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-display text-2xl font-medium text-accent sm:text-3xl">{profile.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">{profile.tagline}</p>

          <p className="mt-4 flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin className="h-4 w-4" />
            {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View my work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
              <Download className="h-4 w-4" />
              Download resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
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

        <div className="min-w-0 animate-fade-up [animation-delay:150ms]">
          <CodeCard />
        </div>
      </div>
    </section>
  );
}
