/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-color': '#030303',
        'secondary-color': '#cfa8d2',
      },
    },
  },
  plugins: [],
}