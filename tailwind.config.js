/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        tomato: '#E63946',
        basil: '#2A9D8F',
        flour: '#F1FAEE',
        anthracite: '#1D3557',
      },
    },
  },
  plugins: [],
}
