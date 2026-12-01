/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0A',
        charcoal: '#121212',
        surface: '#181818',
        card: '#1A1A1A',
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F3E5AB',
          shimmer: '#E5C07B',
          dark: '#997A15',
          champagne: '#F7E7CE',
        },
        roseaccent: '#C2185B',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F3E5AB 50%, #997A15 100%)',
        'gold-radial': 'radial-gradient(circle at top right, rgba(212, 175, 55, 0.14), transparent 60%)',
      },
    },
  },
  plugins: [],
};
