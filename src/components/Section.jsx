import Reveal from './Reveal.jsx';

export default function Section({ id, index, kicker, title, intro, children }) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-sm text-accent">
            {index} <span className="text-slate-600">/</span> {kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-2xl text-slate-400">{intro}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
