/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'movie-bg': '#18181b',      // deep black
        'movie-card': '#232326',    // card background
        'movie-red': '#e50914',     // Netflix red
        'movie-gray': '#b3b3b3',    // light gray for text
      },
    },
  },
  plugins: [],
};