import { ArrowUpRight, CirclePlay, Sparkles } from 'lucide-react';
import Section from './Section.jsx';
import { Reveal, Item } from './motion/Reveal.jsx';
import { SdlcVisual, RoadVisual } from './ProjectVisuals.jsx';
import DemoVideo from './DemoVideo.jsx';
import { GithubIcon } from './BrandIcons.jsx';
import { projects } from '../data.js';

const visuals = { sdlc: SdlcVisual, road: RoadVisual };
const bullets = ['bg-brut-yellow', 'bg-brut-pink', 'bg-brut-lime', 'bg-brut-blue', 'bg-brut-orange'];

function ProjectMedia({ project }) {
  if (project.video) return <DemoVideo video={project.video} title={project.title} />;
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        className="h-full w-full rounded-lg border-3 border-ink object-cover"
        loading="lazy"
      />
    );
  }
  const Visual = visuals[project.visual];
  return Visual ? <Visual /> : null;
}

// The card fades up, then its picture scales in and the text follows line by
// line. On hover the card lifts 4px and its hard shadow grows.
function ProjectCard({ project, flip }) {
  return (
    <Reveal as="article" amount={0.1} stagger={0.07} delayChildren={0.15}>
      <div className="brut-card p-4 shadow-brut-lg transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-brut-xl sm:p-6">
        <div className={`grid gap-8 lg:grid-cols-2 [&>*]:min-w-0 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          <Item variant="scaleIn" className="h-full">
            <ProjectMedia project={project} />
          </Item>

          <div className="flex flex-col p-1 sm:p-2">
            {project.featured && (
              <Item variant="pop" className="mb-5 origin-left">
                <span className="sticker -rotate-2 bg-brut-yellow">
                  <Sparkles className="h-3.5 w-3.5" />
                  Featured project
                </span>
              </Item>
            )}
            <Item as="h3" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {project.title}
            </Item>
            <Item as="p" className="mt-2 font-semibold">
              <span className="marker">{project.subtitle}</span>
            </Item>
            <Item as="p" className="mt-4 leading-relaxed text-ink-soft">
              {project.description}
            </Item>

            <ul className="mt-5 space-y-3">
              {project.highlights.map((h, i) => (
                <Item as="li" key={h.slice(0, 32)} className="flex gap-3 text-sm leading-relaxed">
                  <span
                    className={`mt-1 h-3 w-3 flex-none rounded-sm border-2 border-ink ${bullets[i % bullets.length]}`}
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </Item>
              ))}
            </ul>

            <Item className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="chip bg-paper font-mono text-[11px]">
                  {t}
                </span>
              ))}
            </Item>

            <Item className="mt-auto flex flex-wrap gap-4 pt-8">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost">
                  <GithubIcon className="h-4 w-4" />
                  View code
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="btn-pink">
                  <CirclePlay className="h-4 w-4" />
                  Watch demo
                </a>
              )}
            </Item>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      kicker="Projects"
      title="Things I've built"
      tag="bg-brut-blue"
      intro="Full-stack applications where AI does real work, from reading requirement documents to spotting potholes in video."
    >
      <div className="space-y-12">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} flip={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}
