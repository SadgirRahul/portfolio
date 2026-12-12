import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useInView, useReducedMotion } from 'framer-motion';

// A short, silent screen recording on the card's blue panel. Nothing but the
// poster is downloaded until the card scrolls into view; then it plays in a
// loop, and it pauses again off screen. Visitors who prefer reduced motion see
// the poster and can start it themselves.
export default function DemoVideo({ video, title }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [choice, setChoice] = useState(null); // what the visitor asked for: true = play, false = pause
  const [playing, setPlaying] = useState(false);
  const wanted = choice ?? !reduce;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // play() is refused in some power-saving modes; the poster and button stay.
    if (inView && wanted) el.play().catch(() => {});
    else el.pause();
  }, [inView, wanted]);

  return (
    <div className="relative flex h-full flex-col justify-center gap-5 overflow-hidden rounded-lg border-3 border-ink bg-brut-blue p-4 sm:p-6">
      <div className="dot-bg pointer-events-none absolute inset-0" />

      <div className="relative flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] font-bold uppercase tracking-wider">
        <span>Screen recording</span>
        <button
          type="button"
          onClick={() => setChoice(!playing)}
          aria-label={`${playing ? 'Pause' : 'Play'} the ${title} demo`}
          className="flex items-center gap-1.5 rounded-md border-2 border-ink bg-white px-2 py-1 uppercase shadow-brut-sm hover:bg-brut-yellow"
        >
          {playing ? <Pause className="h-3 w-3" strokeWidth={3} /> : <Play className="h-3 w-3" strokeWidth={3} />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <video
        ref={ref}
        className="relative aspect-video w-full rounded-md border-3 border-ink bg-white object-cover shadow-brut"
        poster={video.poster}
        width="1280"
        height="720"
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={video.alt}
      >
        {/* MP4 first: it is the smaller file, and WebM is the fallback. */}
        <source src={video.mp4} type="video/mp4" />
        <source src={video.webm} type="video/webm" />
      </video>

      <p className="relative text-sm font-semibold leading-relaxed">{video.caption}</p>
    </div>
  );
}
