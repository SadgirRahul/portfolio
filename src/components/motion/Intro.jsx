import { useEffect, useRef } from 'react';
import { m } from 'framer-motion';
import { profile } from '../../data.js';
import { MOTION } from './config.js';
import { EASE, t } from './variants.js';

const LETTER_STAGGER = 0.045;

// Cream screen: the name rises letter by letter out of a mask, a yellow bar
// draws underneath, then the whole screen slides up to uncover the hero.
// Clicking it skips straight to the site.
export default function Intro({ onFinish }) {
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(onFinish, t(MOTION.introHold) * 1000);
    // Block touch scrolling behind the overlay (iOS ignores overflow: hidden).
    const el = ref.current;
    const block = (e) => e.preventDefault();
    el?.addEventListener('touchmove', block, { passive: false });
    el?.addEventListener('wheel', block, { passive: false });
    return () => {
      clearTimeout(timer);
      el?.removeEventListener('touchmove', block);
      el?.removeEventListener('wheel', block);
    };
  }, [onFinish]);

  let index = 0;
  const words = profile.name.split(' ');

  return (
    <m.div
      ref={ref}
      className="intro-overlay fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overscroll-none bg-paper"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: t(0.6), ease: [0.76, 0, 0.24, 1] }}
      onClick={onFinish}
      aria-hidden="true"
    >
      <div className="dot-bg pointer-events-none absolute inset-0" />

      <div className="relative px-6">
        <p className="font-display text-5xl font-bold leading-[1.1] tracking-tight sm:text-7xl lg:text-8xl">
          {/* Each word is a mask; bottom padding leaves room for the "g". */}
          {words.map((word, w) => (
            <span key={word} className={`inline-block overflow-hidden pb-[0.22em] align-bottom ${w ? 'ml-[0.25em]' : ''}`}>
              {[...word].map((ch) => {
                const i = index++;
                return (
                  <m.span
                    key={i}
                    className="inline-block"
                    initial={{ y: '115%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: t(0.12 + i * LETTER_STAGGER), duration: t(0.55), ease: EASE }}
                  >
                    {ch}
                  </m.span>
                );
              })}
            </span>
          ))}
        </p>

        <m.div
          className="mt-3 h-3 origin-left rounded-sm border-2 border-ink bg-brut-yellow shadow-brut-sm sm:h-4"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: t(0.6), duration: t(0.5), ease: EASE }}
        />
        <m.p
          className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-muted sm:text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: t(0.8), duration: t(0.4) }}
        >
          {profile.role}
        </m.p>
      </div>
    </m.div>
  );
}
