/** @type {import('tailwindcss').Config} */
// Brand colours are mirrored from src/config/theme.ts — change them in both places
// (or only here if you just want the CSS to change).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F4EC',
        champagne: '#D8C29A',
        espresso: '#241A16',
        beige: '#E8DED0',
        charcoal: '#302A26',
        gold: '#B99A67',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { luxe: '0.32em' },
      transitionTimingFunction: { luxe: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
