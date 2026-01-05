/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#9333ea',
          light: '#a855f7',
          dark: '#7e22ce',
        },
        dark: {
          100: '#2d2d3a',
          200: '#252530',
          300: '#1e1e28',
          400: '#18181f',
        }
      }
    },
  },
  plugins: [],
}

