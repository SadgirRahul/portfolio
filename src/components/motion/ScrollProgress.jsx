import { m, useReducedMotion, useScroll, useSpring } from 'framer-motion';

// Yellow reading-progress bar along the bottom edge of the navbar. It grows
// with scaleX (a transform), so it never triggers layout.
export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
      className="pointer-events-none absolute inset-x-0 top-[calc(100%+3px)] h-[7px] origin-left border-b-2 border-ink bg-brut-yellow"
    />
  );
}
