import { Layers, Server, Brain, Database, Braces, Wrench } from 'lucide-react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { skills } from '../data.js';

const icons = { Layers, Server, Brain, Database, Braces, Wrench };

export default function Skills() {
  return (
    <Section id="skills" index="02" kicker="Skills" title="What I work with">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[group.icon] ?? Layers;
          return (
            <Reveal
              key={group.title}
              delay={i * 70}
              className="card group p-6 transition hover:border-accent/30"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent/15">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
