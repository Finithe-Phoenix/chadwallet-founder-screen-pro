import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-space)', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        chad: {
          black: '#030403',
          ink: '#0a0f0a',
          panel: '#10170d',
          line: '#22301d',
          green: '#00e676',
          lime: '#2bff8c',
          mint: '#58ff9a',
          red: '#ff4d6d',
          gold: '#ffe066'
        }
      },
      boxShadow: {
        glow: '0 0 80px rgba(0, 230, 118, 0.25)',
        card: '0 20px 90px rgba(0, 0, 0, 0.45)'
      },
      backgroundImage: {
        'radial-lime': 'radial-gradient(circle at 50% 0%, rgba(0,230,118,0.28), rgba(3,4,3,0) 42%)',
        'grid-glow': 'linear-gradient(rgba(0,230,118,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,230,118,0.06) 1px, transparent 1px)'
      },
      keyframes: {
        tickerLeft: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' }
        },
        tickerRight: {
          from: { transform: 'translateX(-50%)' },
          to: { transform: 'translateX(0)' }
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' }
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' }
        }
      },
      animation: {
        tickerLeft: 'tickerLeft 34s linear infinite',
        tickerRight: 'tickerRight 38s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        shimmer: 'shimmer 1.6s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
