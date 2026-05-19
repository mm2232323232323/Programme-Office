/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rag: {
          red: '#ef4444',
          amber: '#f59e0b',
          green: '#22c55e',
        }
      }
    },
  },
  plugins: [],
}
