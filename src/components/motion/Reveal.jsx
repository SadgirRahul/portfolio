import { useMemo } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { buildVariants } from './variants.js';
import { useDistance } from './MotionProvider.jsx';
import { MOTION } from './config.js';

// Animates when it scrolls into view (once). With `stagger`, any <Item> inside
// it animates in sequence after it. Pass `play` instead to control it directly
// (used by the hero, which waits for the intro).
//
// Put hover effects and Tailwind rotate classes on an element *inside* a
// Reveal or Item, never on it: the animation owns this element's transform.
export function Reveal({
  as = 'div',
  variant = 'fadeUp',
  delay,
  stagger,
  delayChildren,
  duration,
  amount = MOTION.amount,
  play,
  className,
  children,
  ...rest
}) {
  const reduce = useReducedMotion();
  const distance = useDistance();
  const variants = useMemo(
    () => buildVariants(variant, { delay, stagger, delayChildren, duration }),
    [variant, delay, stagger, delayChildren, duration],
  );

  // Reduced motion: plain element, shown at once, no transforms.
  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const Comp = m[as];
  const trigger =
    play === undefined
      ? { whileInView: 'show', viewport: { once: true, amount } }
      : { animate: play ? 'show' : 'hidden' };

  return (
    <Comp className={className} initial="hidden" variants={variants} custom={distance} {...trigger} {...rest}>
      {children}
    </Comp>
  );
}

// A child of a <Reveal stagger>: it has no trigger of its own and animates
// when its parent tells it to, in order with its siblings.
export function Item({ as = 'div', variant = 'fadeUp', stagger, delayChildren, duration, className, children, ...rest }) {
  const reduce = useReducedMotion();
  const distance = useDistance();
  const variants = useMemo(
    () => buildVariants(variant, { stagger, delayChildren, duration }),
    [variant, stagger, delayChildren, duration],
  );

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const Comp = m[as];
  return (
    <Comp className={className} variants={variants} custom={distance} {...rest}>
      {children}
    </Comp>
  );
}
