import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// A short, silent screen recording on the card's blue panel. Nothing but the
// poster is downloaded until the card scrolls into view; then it plays in a
// loop, and it pauses again off screen. Visitors who prefer reduced motion see
// the poster. There is no visible control: clicking the video (or Space/Enter
// when it has keyboard focus) pauses or resumes it, so looping motion can
// still be stopped.
export default function DemoVideo({ video }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [choice, setChoice] = useState(null); // what the visitor asked for: true = play, false = pause
  const [playing, setPlaying] = useState(false);
  const wanted = choice ?? !reduce;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // play() is refused in some power-saving modes; the poster stays.
    if (inView && wanted) el.play().catch(() => {});
    else el.pause();
  }, [inView, wanted]);

  const toggle = () => setChoice(!playing);

  return (
    <div className="relative flex h-full flex-col justify-center gap-5 overflow-hidden rounded-lg border-3 border-ink bg-brut-blue p-4 sm:p-6">
      <div className="dot-bg pointer-events-none absolute inset-0" />

      <video
        ref={ref}
        className="relative aspect-video w-full cursor-pointer rounded-md border-3 border-ink bg-white object-cover shadow-brut"
        poster={video.poster}
        width="1280"
        height="720"
        preload="none"
        muted
        loop
        playsInline
        tabIndex={0}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            toggle();
          }
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={`${video.alt}. ${playing ? 'Playing; press to pause.' : 'Paused; press to play.'}`}
      >
        {/* MP4 first: it is the smaller file, and WebM is the fallback. */}
        <source src={video.mp4} type="video/mp4" />
        <source src={video.webm} type="video/webm" />
      </video>

      <p className="relative text-sm font-semibold leading-relaxed">{video.caption}</p>
    </div>
  );
}
