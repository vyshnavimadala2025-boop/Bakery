/**
 * MAISON ÉLÈVE — design tokens.
 * Colours here are used by JS (e.g. meta theme colour, inline styles).
 * The same values are mirrored in /tailwind.config.js for utility classes —
 * when you change a colour, change it in both files.
 */
export const theme = {
  colors: {
    ivory: '#F8F4EC',
    champagne: '#D8C29A',
    espresso: '#241A16',
    beige: '#E8DED0',
    charcoal: '#302A26',
    gold: '#B99A67',
  },
  fonts: {
    heading: '"Cormorant Garamond", Georgia, serif',
    body: 'Inter, system-ui, sans-serif',
  },
  /** Shared easing curve for Framer Motion */
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
} as const;

export type ThemeColor = keyof typeof theme.colors;
