import { useRef } from 'react';
import { m, useReducedMotion, useScroll } from 'framer-motion';
import { Award, Briefcase, ArrowUpRight } from 'lucide-react';
import Section from './Section.jsx';
import { Reveal } from './motion/Reveal.jsx';
import { experience, certificates } from '../data.js';

// The timeline's line draws downward, tied to scroll position: it starts as
// the list enters the screen and is complete by the time it is 60% up.
function TimelineLine({ target }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ['start 85%', 'end 60%'] });
  const cls = 'absolute inset-y-0 left-0 w-[3px] origin-top bg-ink';
  if (reduce) return <span className={cls} aria-hidden="true" />;
  return <m.span className={cls} style={{ scaleY: scrollYProgress }} aria-hidden="true" />;
}

// Each certificate card fills with its own colour on hover.
const hovers = [
  'hover:bg-brut-yellow',
  'hover:bg-brut-pink',
  'hover:bg-brut-blue',
  'hover:bg-brut-lime',
  'hover:bg-brut-violet',
  'hover:bg-brut-orange',
];

function ColumnTitle({ icon: Icon, color, children }) {
  return (
    <h3 className="flex items-center gap-3 font-display text-xl font-bold">
      <span className={`flex h-9 w-9 items-center justify-center rounded-md border-3 border-ink ${color}`}>
        <Icon className="h-4 w-4" strokeWidth={2.5} />
      </span>
      {children}
    </h3>
  );
}

export default function Experience() {
  const timeline = useRef(null);

  return (
    <Section id="experience" index="04" kicker="Experience" title="Experience & certificates" tag="bg-brut-lime">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] [&>*]:min-w-0">
        <div>
          <Reveal>
            <ColumnTitle icon={Briefcase} color="bg-brut-orange">
              Experience
            </ColumnTitle>
          </Reveal>
          <ol ref={timeline} className="relative ml-2 mt-6 space-y-6 pl-[31px]">
            <TimelineLine target={timeline} />
            {experience.map((job, i) => (
              // Jobs slide in from alternating sides.
              <Reveal as="li" key={job.company} variant={i % 2 ? 'right' : 'left'} delay={0.15} className="relative">
                <span
                  className="absolute -left-[38px] top-6 h-4 w-4 rotate-45 border-3 border-ink bg-brut-yellow"
                  aria-hidden="true"
                />
                <div className="brut-card p-6">
                  <span className="chip bg-brut-lime font-mono">{job.period}</span>
                  <h4 className="mt-3 font-display text-xl font-bold">{job.role}</h4>
                  <p className="text-sm font-semibold text-ink-muted">{job.company}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{job.summary}</p>
                  {job.certificate && (
                    <a
                      href={job.certificate}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-bold underline decoration-brut-pink decoration-[3px] underline-offset-4 hover:bg-brut-yellow"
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
          <Reveal>
            <ColumnTitle icon={Award} color="bg-brut-pink">
              Certificates & awards
            </ColumnTitle>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {certificates.map((cert, i) => (
              // Left column slides in from the left, right column from the right.
              <Reveal
                key={cert.title}
                variant={i % 2 ? 'right' : 'left'}
                delay={(i % 2) * 0.08}
                className="h-full"
              >
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`group flex h-full flex-col rounded-lg border-3 border-ink bg-white p-5 shadow-brut transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brut-md ${hovers[i % hovers.length]}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-bold leading-snug">{cert.title}</p>
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-md border-2 border-ink bg-paper transition group-hover:bg-white">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted group-hover:text-ink">{cert.issuer}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
