/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0D0D0D',
          950: '#080808',
          900: '#0D0D0D',
          800: '#141414',
          700: '#1B1B1B',
        },
        surface: {
          DEFAULT: '#171717',
          raised: '#1E1E1E',
          sunken: '#111111',
        },
        gold: {
          DEFAULT: '#B88A44',
          50: '#FBF6EC',
          100: '#F1E4C9',
          200: '#E4CE9E',
          300: '#D4B876',
          400: '#C6A05B',
          500: '#B88A44',
          600: '#9C7238',
          700: '#7C5A2E',
          800: '#5C4322',
          900: '#3D2C16',
        },
        cream: '#F7F7F7',
        muted: '#A0A0A0',
        hairline: 'rgba(247,247,247,0.08)',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '10xl': ['9rem', { lineHeight: '0.9', letterSpacing: '-0.03em' }],
        '11xl': ['12rem', { lineHeight: '0.86', letterSpacing: '-0.04em' }],
      },
      letterSpacing: {
        luxe: '0.28em',
        wide2: '0.18em',
      },
      maxWidth: {
        'screen-2xl': '1440px',
        'screen-3xl': '1680px',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
        38: '9.5rem',
        112: '28rem',
        128: '32rem',
        144: '36rem',
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(0,0,0,0.55)',
        lift: '0 40px 120px -30px rgba(0,0,0,0.75)',
        gold: '0 0 0 1px rgba(184,138,68,0.35), 0 18px 50px -18px rgba(184,138,68,0.28)',
        ring: 'inset 0 0 0 1px rgba(247,247,247,0.08)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E4CE9E 0%, #B88A44 45%, #7C5A2E 100%)',
        'gold-sheen': 'linear-gradient(100deg, transparent 20%, rgba(228,206,158,0.65) 48%, rgba(184,138,68,0.15) 52%, transparent 80%)',
        'radial-fade': 'radial-gradient(120% 120% at 50% 0%, rgba(184,138,68,0.10) 0%, transparent 55%)',
        'vignette': 'radial-gradient(120% 100% at 50% 40%, transparent 40%, rgba(0,0,0,0.55) 100%)',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.19, 1, 0.22, 1)',
        'in-out-soft': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 2.4s linear infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fade-up 0.9s cubic-bezier(0.19,1,0.22,1) both',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
