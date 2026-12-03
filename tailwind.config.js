/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#FDFBFA',
        basalt: '#121212',
        gold: '#A68A64',
        sand: '#F4F0EB',
        clay: '#8C7A63',
      },
      fontFamily: {
        sans: ['Tajawal', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Tajawal', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      boxShadow: {
        plinth: '0 40px 80px -40px rgba(18,18,18,0.45), 0 18px 30px -24px rgba(18,18,18,0.25)',
        soft: '0 24px 60px -36px rgba(18,18,18,0.35)',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
