import { MOTION } from './config.js';

// Scales a time in seconds by the global speed setting.
export const t = (seconds) => seconds * MOTION.speed;

export const EASE = MOTION.ease;
// Slight overshoot, for things that "pop" in like stickers.
export const EASE_BACK = [0.34, 1.56, 0.64, 1];

// Only transform and opacity are animated. `d` is the travel distance for the
// current screen size (see MotionProvider).
const base = {
  fadeUp: { hidden: (d) => ({ opacity: 0, y: d.y }), show: { opacity: 1, y: 0 } },
  fadeIn: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  scaleIn: { hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } },
  pop: { hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } },
  left: { hidden: (d) => ({ opacity: 0, x: -d.x }), show: { opacity: 1, x: 0 } },
  right: { hidden: (d) => ({ opacity: 0, x: d.x }), show: { opacity: 1, x: 0 } },
  drawX: { hidden: { scaleX: 0 }, show: { scaleX: 1 } },
  // A container that does not move itself and only times its children.
  none: { hidden: {}, show: {} },
};

const durations = { pop: 0.45, drawX: 0.6, fadeIn: 0.5 };

export function buildVariants(name, { delay = 0, stagger, delayChildren = 0, duration } = {}) {
  const v = base[name] ?? base.fadeUp;
  const transition = {
    duration: t(duration ?? durations[name] ?? 0.7),
    ease: name === 'pop' ? EASE_BACK : EASE,
  };
  // Only set `delay` when there is one: a child's own `delay` replaces the
  // stagger offset its parent hands it, so an explicit 0 would cancel it.
  if (delay) transition.delay = t(delay);
  if (stagger) {
    transition.staggerChildren = t(stagger);
    // Children also wait for this element's own delay.
    transition.delayChildren = t(delayChildren + delay);
  }
  return { hidden: v.hidden, show: { ...v.show, transition } };
}
