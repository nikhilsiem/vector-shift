/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class', // Enable dark mode based on class
  theme: {
    extend: {
      colors: {
        'vectorshift': {
          primary: '#8B5CF6',
          secondary: '#A855F7',
          dark: '#1E1B4B',
          accent: '#3B82F6'
        }
      },
      backgroundImage: {
        'gradient-vectorshift': 'linear-gradient(135deg, #8B5CF6 0%, #3B82F7 100%)',
        'node-gradient': 'linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)'
      },
      spacing: {
        '15': '3.75rem',
        '50': '12.5rem'
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}