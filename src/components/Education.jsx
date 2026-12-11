import { GraduationCap } from 'lucide-react';
import Section from './Section.jsx';
import { Reveal, Item } from './motion/Reveal.jsx';
import { education } from '../data.js';

const styles = [
  { icon: 'bg-brut-yellow', score: 'bg-brut-pink' },
  { icon: 'bg-brut-blue', score: 'bg-brut-lime' },
];

export default function Education() {
  return (
    <Section
      id="education"
      index="05"
      kicker="Education"
      title="Where I've studied"
      tag="bg-white"
      className="border-y-3 border-ink bg-brut-orange"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((item, i) => {
          const style = styles[i % styles.length];
          return (
            // Cards fade up one after the other; the icon and score sticker pop in.
            <Reveal key={item.degree} delay={i * 0.1} stagger={0.12} delayChildren={0.25} className="h-full">
              <div className="brut-card brut-lift h-full p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <Item
                    as="span"
                    variant="pop"
                    className={`flex h-12 w-12 flex-none items-center justify-center rounded-md border-3 border-ink ${style.icon}`}
                  >
                    <GraduationCap className="h-6 w-6" strokeWidth={2.25} />
                  </Item>
                  <span className="chip bg-paper font-mono">{item.period}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{item.degree}</h3>
                <p className="mt-1 text-sm font-semibold text-ink-muted">{item.school}</p>
                <Item variant="pop" className="mt-5 origin-left">
                  <p className={`sticker -rotate-2 font-mono normal-case tracking-normal ${style.score}`}>{item.score}</p>
                </Item>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
