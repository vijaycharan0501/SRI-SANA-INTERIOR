/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory:        '#EDE3D3', // Warm Cream
        gold:         '#C7A45D', // Muted Brass
        'gold-light': '#D4B882',
        'gold-dark':  '#A98260', // Walnut Brown
        charcoal:     '#252B35', // Deep Charcoal
        beige:        '#EDE3D3', // Warm Cream
        taupe:        '#A98260', // Walnut Brown
        'pure-white': '#FFFFFF',
        // Modern Heritage Luxury Official System
        'warm-cream': '#EDE3D3',
        'walnut':     '#A98260',
        'forest':     '#263C36',
        'deep-charcoal': '#252B35',
        'brass':      '#C7A45D',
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
        'soft-gold':   '#C7A45D',
        graphite:      '#252B35',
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
