import { ArrowUpRight, CirclePlay, Sparkles } from 'lucide-react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { SdlcVisual, RoadVisual } from './ProjectVisuals.jsx';
import { GithubIcon } from './BrandIcons.jsx';
import { projects } from '../data.js';

const visuals = { sdlc: SdlcVisual, road: RoadVisual };
const bullets = ['bg-brut-yellow', 'bg-brut-pink', 'bg-brut-lime', 'bg-brut-blue', 'bg-brut-orange'];

function ProjectMedia({ project }) {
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

function ProjectCard({ project, flip }) {
  return (
    <Reveal as="article">
      <div className="brut-card p-4 shadow-brut-lg sm:p-6">
        <div className={`grid gap-8 lg:grid-cols-2 [&>*]:min-w-0 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          <ProjectMedia project={project} />

          <div className="flex flex-col p-1 sm:p-2">
            {project.featured && (
              <span className="sticker mb-5 -rotate-2 bg-brut-yellow">
                <Sparkles className="h-3.5 w-3.5" />
                Featured project
              </span>
            )}
            <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h3>
            <p className="mt-2 font-semibold">
              <span className="marker">{project.subtitle}</span>
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">{project.description}</p>

            <ul className="mt-5 space-y-3">
              {project.highlights.map((h, i) => (
                <li key={h.slice(0, 32)} className="flex gap-3 text-sm leading-relaxed">
                  <span
                    className={`mt-1 h-3 w-3 flex-none rounded-sm border-2 border-ink ${bullets[i % bullets.length]}`}
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="chip bg-paper font-mono text-[11px]">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap gap-4 pt-8">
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
            </div>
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
