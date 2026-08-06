/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0a0a0a',
        'brand-purple': '#6200EE',
        'brand-teal': '#03DAC6',
        'brand-gold': '#FFD700',
      }
    },
  },
  plugins: [],
}