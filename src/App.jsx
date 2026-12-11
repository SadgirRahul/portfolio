import { useCallback, useLayoutEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import MotionProvider from './components/motion/MotionProvider.jsx';
import Intro from './components/motion/Intro.jsx';
import { MOTION, INTRO_SEEN_KEY } from './components/motion/config.js';

// The intro is skipped when it is switched off, when the visitor prefers
// reduced motion, when they arrive on a section link (#projects), and after
// it has played once in this tab.
function shouldPlayIntro() {
  if (!MOTION.intro || window.location.hash) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
  } catch {
    return false;
  }
}

const lockScroll = () => {
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
};
const unlockScroll = () => {
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
};

export default function App() {
  const [playIntro] = useState(shouldPlayIntro);
  // `ready` starts the hero and navbar entrance.
  const [ready, setReady] = useState(!playIntro);
  const finishIntro = useCallback(() => setReady(true), []);

  useLayoutEffect(() => {
    if (!playIntro) return undefined;
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // Storage blocked: the intro may play again next time, nothing breaks.
    }
    lockScroll();
    // Never leave the page locked, even if the exit animation is interrupted.
    const safety = setTimeout(unlockScroll, 5000);
    return () => {
      clearTimeout(safety);
      unlockScroll();
    };
  }, [playIntro]);

  return (
    <MotionProvider>
      <AnimatePresence onExitComplete={unlockScroll}>
        {!ready && <Intro key="intro" onFinish={finishIntro} />}
      </AnimatePresence>

      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:border-3 focus:border-ink focus:bg-brut-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-ink focus:shadow-brut"
      >
        Skip to content
      </a>
      <Navbar ready={ready} />
      <main className="overflow-x-clip">
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
