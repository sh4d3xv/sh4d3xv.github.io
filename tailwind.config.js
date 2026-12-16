/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#f3e9d7',
          deep: '#eadcc3',
          card: '#fbf4e6',
        },
        ink: {
          DEFAULT: '#191a18',
          muted: '#55524a',
          faint: '#59564a',
        },
        petrol: {
          DEFAULT: '#1c4b6e',
          soft: '#2a628c',
        },
        riso: {
          DEFAULT: '#b02e16',
          hover: '#c0361c',
        },
        butter: {
          DEFAULT: '#f0bf4c',
          soft: '#f7d98a',
        },
      },
      fontFamily: {
        sans: ['Instrument Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Bricolage Grotesque', 'Instrument Sans', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'Segoe Script', 'cursive'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}
