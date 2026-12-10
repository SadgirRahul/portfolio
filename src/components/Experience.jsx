import { Award, Briefcase, ArrowUpRight } from 'lucide-react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { experience, certificates } from '../data.js';

export default function Experience() {
  return (
    <Section id="experience" index="04" kicker="Experience" title="Experience & certificates">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] [&>*]:min-w-0">
        <div>
          <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
            <Briefcase className="h-4 w-4" /> Experience
          </h3>
          <ol className="mt-5 space-y-5 border-l border-white/10 pl-6">
            {experience.map((job) => (
              <Reveal as="li" key={job.company} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-ink-950" />
                <div className="card p-6">
                  <p className="font-mono text-xs text-accent">{job.period}</p>
                  <h4 className="mt-2 font-display text-lg font-semibold text-white">{job.role}</h4>
                  <p className="text-sm text-slate-400">{job.company}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{job.summary}</p>
                  {job.certificate && (
                    <a
                      href={job.certificate}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-soft"
                    >
                      View certificate <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
            <Award className="h-4 w-4" /> Certificates & awards
          </h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {certificates.map((cert, i) => (
              <Reveal key={cert.title} delay={i * 50}>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="card group flex h-full flex-col p-5 transition hover:border-accent/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold leading-snug text-slate-100">{cert.title}</p>
                    <ArrowUpRight className="h-4 w-4 flex-none text-slate-500 transition group-hover:text-accent" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">{cert.issuer}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
