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
        sitebg: '#FFF1EF', // pale peach
        sitebg2: '#FFD9DD', // blush pink
        sitebg3: '#FFE5DA', // soft coral
        sitetext: '#5E2741', // deep plum
        heading: '#9D214B', // rich rose
        accent1: '#FFB4C3', // warm pink
        accent2: '#FF9C87', // peach
        accent3: '#FFD3B6', // light apricot
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
      },
    },
  },
  plugins: [],
}
