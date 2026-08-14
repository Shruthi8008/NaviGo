/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6C3FC5',
        secondary: '#00BFA5',
        safe: '#2ECC71',
        moderate: '#F39C12',
        danger: '#E74C3C',
        darkbg: '#0F0F1A',
        surface: '#1A1A2E',
        card: '#22223B',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
