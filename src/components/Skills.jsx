import { Layers, Server, Brain, Database, Braces, Wrench } from 'lucide-react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { skills } from '../data.js';

const icons = { Layers, Server, Brain, Database, Braces, Wrench };
const colors = ['bg-brut-yellow', 'bg-brut-pink', 'bg-brut-lime', 'bg-brut-blue', 'bg-brut-orange', 'bg-brut-violet'];

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      kicker="Skills"
      title="What I work with"
      tag="bg-white"
      className="border-y-3 border-ink bg-brut-violet"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[group.icon] ?? Layers;
          return (
            <Reveal key={group.title} delay={i * 70} className="h-full">
              <div className="brut-card brut-lift h-full p-6">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-md border-3 border-ink ${colors[i % colors.length]}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.25} />
                  </span>
                  <h3 className="font-display text-xl font-bold">{group.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
