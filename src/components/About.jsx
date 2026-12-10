import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { about } from '../data.js';

export default function About() {
  return (
    <Section id="about" index="01" kicker="About" title="A developer who likes the whole stack">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] [&>*]:min-w-0">
        <Reveal className="space-y-5 text-lg leading-relaxed text-slate-400">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={120} className="card divide-y divide-white/[0.06] self-start">
          {about.facts.map((fact) => (
            <div key={fact.label} className="flex items-baseline justify-between gap-6 px-6 py-4">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-500">{fact.label}</span>
              <span className="text-right text-sm font-medium text-slate-200">{fact.value}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
