import Section from './Section.jsx';
import { Reveal, Item } from './motion/Reveal.jsx';
import { about } from '../data.js';

export default function About() {
  return (
    <Section id="about" index="01" kicker="About" title="A developer who likes the whole stack" tag="bg-brut-yellow">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] [&>*]:min-w-0">
        {/* Paragraphs fade up one after the other. */}
        <Reveal variant="none" stagger={0.12} className="space-y-5 text-lg leading-relaxed text-ink-soft">
          {about.paragraphs.map((p) => (
            <Item as="p" key={p.slice(0, 24)}>
              {p}
            </Item>
          ))}
        </Reveal>

        {/* The facts card scales in from 95%, then its rows fade in. */}
        <Reveal variant="scaleIn" delay={0.1} stagger={0.07} delayChildren={0.25} className="self-start">
          <div className="brut-card overflow-hidden">
            <p className="border-b-3 border-ink bg-brut-violet px-6 py-3 font-display text-sm font-bold uppercase tracking-wider">
              Quick facts
            </p>
            <dl className="divide-y-2 divide-ink">
              {about.facts.map((fact) => (
                <Item variant="fadeIn" key={fact.label} className="flex items-baseline justify-between gap-6 px-6 py-4">
                  <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">{fact.label}</dt>
                  <dd className="text-right text-sm font-bold">{fact.value}</dd>
                </Item>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
