import { ArrowUpRight, ChevronRight, CirclePlay, Sparkles } from 'lucide-react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { SdlcVisual, RoadVisual } from './ProjectVisuals.jsx';
import { GithubIcon } from './BrandIcons.jsx';
import { projects } from '../data.js';

const visuals = { sdlc: SdlcVisual, road: RoadVisual };

function ProjectMedia({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        className="h-full w-full rounded-2xl border border-white/[0.07] object-cover"
        loading="lazy"
      />
    );
  }
  const Visual = visuals[project.visual];
  return Visual ? <Visual /> : null;
}

function ProjectCard({ project, flip }) {
  return (
    <Reveal as="article" className="card overflow-hidden p-4 sm:p-6">
      <div className={`grid gap-8 lg:grid-cols-2 [&>*]:min-w-0 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <ProjectMedia project={project} />

        <div className="flex flex-col p-1 sm:p-2">
          {project.featured && (
            <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
              <Sparkles className="h-3 w-3" />
              Featured project
            </span>
          )}
          <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">{project.title}</h3>
          <p className="mt-1 text-sm font-medium text-accent">{project.subtitle}</p>
          <p className="mt-4 leading-relaxed text-slate-400">{project.description}</p>

          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h.slice(0, 32)} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                <ChevronRight className="mt-0.5 h-4 w-4 flex-none text-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="chip font-mono text-[11px]">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-3 pt-7">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost">
                <GithubIcon className="h-4 w-4" />
                View code
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="btn-primary">
                <CirclePlay className="h-4 w-4" />
                Watch demo
              </a>
            )}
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
      intro="Full-stack applications where AI does real work, from reading requirement documents to spotting potholes in video."
    >
      <div className="space-y-8">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} flip={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}
