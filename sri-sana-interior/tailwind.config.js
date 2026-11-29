/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory:        '#F5F1E9',
        gold:         '#C2A477',
        'gold-light': '#D4B882',
        'gold-dark':  '#A8894F',
        charcoal:     '#292724',
        beige:        '#DED4C5',
        taupe:        '#786957',
        'pure-white': '#FFFFFF',
        // Official SRI SANA Interiors Brand Palette
        navy:         '#06102B',
        'navy-deep':   '#03091E',
        'royal-blue':  '#193B80',
        'royal-dark':  '#0A1C4D',
        cyan:         '#00D2FF',
        'cyan-light':  '#38BDF8',
        'cyan-soft':   '#E0F2FE',
        // Enhanced Complementary Palette
        teal:          '#42AFC7',
        forest:        '#263B35',
        'soft-gold':   '#D5B45B',
        graphite:      '#26313D',
      },
      fontFamily: {
        serif:   ["'Playfair Display'", 'Georgia', 'serif'],
        sans:    ["'Inter'", 'system-ui', 'sans-serif'],
        telugu:  ["'Noto Sans Telugu'", 'sans-serif'],
      },
      aspectRatio: {
        portrait:  '3/4',
        landscape: '16/9',
      },
    },
  },
  plugins: [],
}
