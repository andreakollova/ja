/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: '#151414',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      keyframes: {
        highlight: {
          '0%, 20%, 100%': { borderColor: '#e7e5e4', backgroundColor: 'transparent' }, // stone-200
          '10%': { borderColor: '#a8a29e', backgroundColor: '#f5f5f4' }, // stone-400, stone-100
        },
        highlightDark: {
          '0%, 20%, 100%': { borderColor: '#292524', backgroundColor: 'transparent' }, // stone-800
          '10%': { borderColor: '#57534e', backgroundColor: '#1c1917' }, // stone-600, stone-900
        }
      },
      animation: {
        'key-up': 'highlight 4s infinite 0s',
        'key-down': 'highlight 4s infinite 1s',
        'key-right': 'highlight 4s infinite 2s',
        'key-left': 'highlight 4s infinite 3s',
        'key-up-dark': 'highlightDark 4s infinite 0s',
        'key-down-dark': 'highlightDark 4s infinite 1s',
        'key-right-dark': 'highlightDark 4s infinite 2s',
        'key-left-dark': 'highlightDark 4s infinite 3s',
      }
    },
  },
  plugins: [],
}