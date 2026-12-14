/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#121212',
          light: '#2A2A2A',
          dark: '#000000',
        },
        gold: {
          DEFAULT: '#CC0000',
          light: '#FF2D2D',
          dark: '#8B0000',
        },
        ivory: '#F8F5EE',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
