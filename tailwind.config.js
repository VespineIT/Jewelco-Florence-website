const { fontFamily } = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = { // <-- This was the line that needed to be fixed
  // We use 'class' strategy for next-themes to allow manual toggle
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Define palette using CSS variables for theme switching
        'light-bg': 'var(--bg-light)',
        'light-text': 'var(--text-light)',
        'dark-bg': 'var(--bg-dark)',
        'dark-text': 'var(--text-dark)',
        'gold': {
          100: 'var(--gold-100)',
          200: 'var(--gold-200)',
        },
        'accent': 'var(--accent)',
      },
      fontFamily: {
        // Load fonts in layout.jsx and assign them to CSS variables
        sans: ['var(--font-inter)', ...fontFamily.sans],
        display: ['var(--font-playfair)', ...fontFamily.serif],
      },
      borderRadius: {
        // Prompt requirement
        '2xl': '1rem',
      },
      boxShadow: {
        'soft': '0 4px 12px rgba(0, 0, 0, 0.05)',
        'soft-dark': '0 4px 12px rgba(212, 175, 55, 0.1)',
      },
      // Animations for hero and shimmer effects
      keyframes: {
        goldShimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeInUp: {
            '0%': { opacity: 0, transform: 'translateY(20px)' },
            '100%': { opacity: 1, transform: 'translateY(0)' },
          },
        popIn: {
          '0%': { opacity: 0, transform: 'scale(0.9)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
      },
      animation: {
        goldShimmer: 'goldShimmer 3s ease-in-out infinite',
        fadeInUp: 'fadeInUp 0.6s ease-out forwards',
        popIn: 'popIn 0.4s ease-out forwards',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};