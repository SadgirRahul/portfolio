/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Neobrutalism palette: black ink on cream paper, plus flat bright fills.
        ink: {
          DEFAULT: '#111111',
          soft: '#2b2b2b',
          muted: '#4f4f4f',
        },
        paper: {
          DEFAULT: '#fff8e7',
          deep: '#f6ecd2',
        },
        brut: {
          yellow: '#ffd23f',
          pink: '#ff90bc',
          blue: '#88c9ff',
          lime: '#b8f35a',
          violet: '#c3a6ff',
          orange: '#ff9f5a',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk Variable"', '"Inter Variable"', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      borderWidth: {
        3: '3px',
      },
      boxShadow: {
        // Hard offset shadows, no blur.
        'brut-sm': '2px 2px 0 0 #111111',
        brut: '4px 4px 0 0 #111111',
        'brut-md': '6px 6px 0 0 #111111',
        'brut-lg': '8px 8px 0 0 #111111',
        'brut-xl': '12px 12px 0 0 #111111',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        flow: {
          '0%': { left: '-12%' },
          '100%': { left: '100%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        flow: 'flow 3.2s linear infinite',
        marquee: 'marquee 45s linear infinite',
      },
    },
  },
  plugins: [],
};
