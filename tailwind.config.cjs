module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        primary: {
          500: '#6366F1',
          600: '#7C3AED',
          700: '#8B5CF6'
        }
      }
    }
  },
  plugins: []
}
