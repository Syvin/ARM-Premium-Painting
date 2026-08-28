import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep navy — grounding, from the original footer
        navy: {
          DEFAULT: '#0B2740',
          600: '#143B5E',
          500: '#1D4F79',
        },
        // Brand blue, darkened to pass WCAG AA as text on light backgrounds
        brand: {
          DEFAULT: '#12719E', // 4.9:1 on cream — AA for body text
          600: '#0E5A7E',
          400: '#29ABE2', // original bright blue — fills & dark-bg text only
          100: '#DDF0FA',
        },
        // Original accent orange, kept for fills (always paired with near-black text)
        accent: {
          DEFAULT: '#F7941D',
          600: '#D97906',
          100: '#FDEBD3',
        },
        cream: '#FBF9F6',
        ink: {
          DEFAULT: '#1B2430', // 13:1 on cream
          muted: '#4B5A6B', // 7.4:1 on cream
        },
        line: '#E4DED6',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Fluid scale — no clipped buttons, no fixed heights
        'fluid-sm': ['clamp(0.9375rem, 0.9rem + 0.2vw, 1rem)', { lineHeight: '1.6' }],
        'fluid-base': ['clamp(1.0625rem, 1rem + 0.35vw, 1.1875rem)', { lineHeight: '1.7' }],
        'fluid-lg': ['clamp(1.1875rem, 1.1rem + 0.5vw, 1.375rem)', { lineHeight: '1.6' }],
        'fluid-xl': ['clamp(1.375rem, 1.25rem + 0.7vw, 1.75rem)', { lineHeight: '1.4' }],
        'fluid-2xl': ['clamp(1.625rem, 1.4rem + 1.1vw, 2.25rem)', { lineHeight: '1.25' }],
        'fluid-3xl': ['clamp(2rem, 1.6rem + 1.9vw, 3rem)', { lineHeight: '1.15' }],
        'fluid-4xl': ['clamp(2.375rem, 1.8rem + 2.7vw, 3.75rem)', { lineHeight: '1.08' }],
      },
      maxWidth: { prose: '68ch', content: '75rem' },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out-strong': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,39,64,0.04), 0 8px 24px -12px rgba(11,39,64,0.18)',
        lift: '0 2px 4px rgba(11,39,64,0.06), 0 18px 40px -18px rgba(11,39,64,0.28)',
      },
    },
  },
  plugins: [],
} satisfies Config;
