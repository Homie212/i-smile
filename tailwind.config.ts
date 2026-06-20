import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3730a3',
        secondary: '#5b21b6',
        accent: '#be185d',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(15, 23, 42, 0.15)',
      },
    },
  },
  plugins: [],
}

export default config
