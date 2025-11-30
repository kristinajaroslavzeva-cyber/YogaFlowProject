/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {
      colors: {
        yoga: {
          purple: '#E0D4F5',
          darkPurple: '#5D5076',
          teal: '#C8E6E2',
          blue: '#D2E0FB',
          accent: '#9A92E8',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Lato"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}