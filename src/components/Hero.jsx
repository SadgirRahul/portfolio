import { ArrowRight, Download, MapPin } from 'lucide-react';
import { profile } from '../data.js';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './BrandIcons.jsx';
import { Reveal, Item } from './motion/Reveal.jsx';

const S = ({ children }) => <span className="text-brut-yellow">{children}</span>;
const K = ({ children }) => <span className="text-white">{children}</span>;
const P = ({ children }) => <span className="text-neutral-400">{children}</span>;

function CodeCard() {
  const lines = [
    <>
      <span className="text-brut-pink">const</span> <span className="text-brut-blue">rahul</span> <P>=</P> <P>{'{'}</P>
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
    <div className="overflow-hidden rounded-xl border-3 border-ink bg-ink shadow-brut-xl">
      <div className="flex items-center gap-2 border-b-3 border-ink bg-brut-pink px-4 py-3">
        <span className="h-3.5 w-3.5 rounded-full border-2 border-ink bg-[#ff5f57]" />
        <span className="h-3.5 w-3.5 rounded-full border-2 border-ink bg-brut-yellow" />
        <span className="h-3.5 w-3.5 rounded-full border-2 border-ink bg-brut-lime" />
        <span className="ml-3 font-mono text-xs font-bold">rahul.js</span>
      </div>
      <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-7 sm:text-sm">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="mr-5 w-4 flex-none select-none text-right text-neutral-500">{i + 1}</span>
            <code className="flex-none whitespace-pre">{line}</code>
          </div>
        ))}
      </pre>
    </div>
  );
}

// `ready` turns true when the intro has finished (or at once when it is skipped);
// the hero then enters piece by piece, about 0.1s apart.
export default function Hero({ ready = true }) {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="dot-bg pointer-events-none absolute inset-0" />

      <Reveal
        play={ready}
        variant="none"
        stagger={0.1}
        delayChildren={0.05}
        className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 pb-20 sm:px-8 sm:pb-24 lg:grid-cols-[1.15fr_1fr]"
      >
        <div className="min-w-0">
          <Item variant="pop" className="origin-left">
            <span className="sticker -rotate-2 bg-brut-lime">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ink" />
              </span>
              {profile.status}
            </span>
          </Item>

          <Item as="p" className="mt-8 font-mono text-sm font-semibold text-ink-muted">
            Hi, I'm
          </Item>
          <Item
            as="h1"
            className="mt-2 font-display text-[3.4rem] font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.25rem]"
          >
            {profile.name}
          </Item>
          <Item className="mt-6">
            <p className="inline-block -rotate-1 rounded-md border-3 border-ink bg-brut-yellow px-3 py-1 font-display text-xl font-bold shadow-brut sm:text-2xl">
              {profile.role}
            </p>
          </Item>
          <Item as="p" className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
            {profile.tagline}
          </Item>

          <Item as="p" className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-ink-muted">
            <MapPin className="h-4 w-4" />
            {profile.location}
          </Item>

          <Item className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View my work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href={profile.resumeDownload} target="_blank" rel="noreferrer" className="btn-ghost">
              <Download className="h-4 w-4" />
              Download resume
            </a>
          </Item>

          <Item className="mt-8 flex items-center gap-3">
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="icon-link" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href={profile.links.leetcode} target="_blank" rel="noreferrer" className="icon-link" aria-label="LeetCode">
              <LeetcodeIcon />
            </a>
          </Item>
        </div>

        <div className="relative min-w-0">
          <Item variant="scaleIn">
            <div className="lg:rotate-1">
              <CodeCard />
            </div>
          </Item>
          <Item variant="pop" className="absolute -bottom-5 left-4 sm:left-8">
            <span className="sticker rotate-[-4deg] bg-brut-blue">Building Smart SDLC</span>
          </Item>
        </div>
      </Reveal>
    </section>
  );
}
