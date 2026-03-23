/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f4f7ed',
          100: '#e6ecd6',
          200: '#cfdab2',
          300: '#b1c283',
          400: '#96ac5c',
          500: '#6b8e23', // olive drab - main green
          600: '#577319',
          700: '#435816',
          800: '#384715',
          900: '#303c15',
        }
      }
    },
  },
  plugins: [],
}
