// Every motion setting for the site lives here.

export const MOTION = {
  // Set to false to turn the intro screen off completely.
  intro: true,
  // Seconds the intro stays on screen before it slides away (about 0.6s more).
  introHold: 1.3,
  // Multiplies every duration, delay and stagger: 1.4 = slower, 0.7 = faster.
  speed: 1,
  // Smooth ease-out used by most animations.
  ease: [0.22, 1, 0.36, 1],
  // How far elements travel as they appear, in pixels.
  distance: {
    desktop: { y: 28, x: 32 },
    mobile: { y: 16, x: 16 },
  },
  // Portion of an element that must be on screen before it animates.
  amount: 0.18,
};

// The intro plays once per browser tab session.
export const INTRO_SEEN_KEY = 'rs-intro-seen';
