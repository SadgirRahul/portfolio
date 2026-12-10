import { GraduationCap } from 'lucide-react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { education } from '../data.js';

export default function Education() {
  return (
    <Section id="education" index="05" kicker="Education" title="Where I've studied">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, i) => (
          <Reveal key={item.degree} delay={i * 90} className="card p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-accent/10 text-accent">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="font-mono text-xs text-slate-500">{item.period}</span>
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold text-white">{item.degree}</h3>
            <p className="mt-1 text-sm text-slate-400">{item.school}</p>
            <p className="mt-4 inline-flex rounded-lg border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
              {item.score}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
