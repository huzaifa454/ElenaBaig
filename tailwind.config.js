/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ["Inter", "sans-serif"],
        heading: ["Oswald", "sans-serif"],
      },
      colors: {
        sitebg: '#E6E6FA', // light lavender
        sitebg2: '#FFD1DC', // blush pink
        sitebg3: '#B0E0FF', // powder blue
        sitetext: '#232946', // charcoal/navy
        heading: '#232946', // charcoal/navy
        accent1: '#FFDAB9', // peach
        accent2: '#A3F7BF', // mint
        accent3: '#FFFACD', // soft yellow
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
      },
    },
  },
  plugins: [],
}
