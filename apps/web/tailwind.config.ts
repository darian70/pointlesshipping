import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0F172A',
          accent: '#FF4D4F',
          bg: '#FFFFFF'
        }
      },
      fontFamily: {
        display: ['"Comic Sans MS"', '"Comic Neue"', 'Fredoka', 'ui-rounded', 'system-ui', 'cursive', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(255,77,79,0.25)',
        doodle: '4px 4px 0 0 rgba(0,0,0,0.8)'
      },
    },
  },
  plugins: [],
}
export default config
