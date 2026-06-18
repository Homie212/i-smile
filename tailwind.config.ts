import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
        secondary: '#8b5cf6',
        accent: '#ec4899',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(15, 23, 42, 0.15)',
      },
    },
  },
  plugins: [],
}

export default config
