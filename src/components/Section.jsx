import { Reveal, Item } from './motion/Reveal.jsx';

// `tag` is the colour class of the section's label, e.g. 'bg-brut-pink'.
// `className` sets the section's own background band, if any.
// The header enters in sequence: label, title, underline drawing in, intro.
export default function Section({ id, index, kicker, title, intro, tag = 'bg-brut-yellow', className = '', children }) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal variant="none" stagger={0.1}>
          <Item>
            <span
              className={`inline-flex items-center gap-2 rounded-md border-3 border-ink px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider shadow-brut-sm ${tag}`}
            >
              {index} <span aria-hidden="true">/</span> {kicker}
            </span>
          </Item>
          <Item as="h2" className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </Item>
          <Item variant="drawX" className="mt-4 h-[5px] w-20 origin-left rounded-full bg-ink" aria-hidden="true" />
          {intro && (
            <Item as="p" className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {intro}
            </Item>
          )}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
