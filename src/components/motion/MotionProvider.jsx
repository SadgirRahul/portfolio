import { createContext, useContext, useEffect, useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { MOTION } from './config.js';

const SMALL = '(max-width: 639px)';
const DistanceContext = createContext(MOTION.distance.desktop);

// Travel distance for the current screen: shorter on phones.
export const useDistance = () => useContext(DistanceContext);

function useIsSmall() {
  const [small, setSmall] = useState(() => window.matchMedia(SMALL).matches);
  useEffect(() => {
    const mq = window.matchMedia(SMALL);
    const onChange = () => setSmall(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return small;
}

// LazyMotion with domAnimation ships only the DOM animation features (no drag
// or layout animations). They are bundled with the page rather than fetched
// later, so the intro starts the moment the page renders. `strict` makes sure
// components use the light `m` elements. reducedMotion="user" follows the
// visitor's system setting.
export default function MotionProvider({ children }) {
  const small = useIsSmall();
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <DistanceContext.Provider value={small ? MOTION.distance.mobile : MOTION.distance.desktop}>
          {children}
        </DistanceContext.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}
