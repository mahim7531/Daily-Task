import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 24px 60px rgba(20,25,50,0.25)',
        soft: '0 24px 80px rgba(15, 23, 42, 0.12)',
      },
      colors: {
        surface: {
          DEFAULT: '#090b12',
          muted: '#11151f',
        },
        accent: {
          blue: '#7c3aed',
          purple: '#5b21b6',
          cyan: '#22d3ee',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at top, rgba(99,102,241,0.18), transparent 55%)',
      },
    },
  },
  plugins: [],
};

export default config;
