/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',
        accent: {
          DEFAULT: '#06b6d4',
          600: '#0891b2'
        },
        concrete: '#6b7280',
        glass: 'rgba(255,255,255,0.6)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        soft: '0 6px 18px rgba(15,23,42,0.08)'
      }
    },
  },
  plugins: [],
}