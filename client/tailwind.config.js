/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d9eeff',
          200: '#b9ddff',
          300: '#8dc8ff',
          400: '#5ba7ff',
          500: '#2b85ff',
          600: '#1366f0',
          700: '#0e4db3',
          800: '#0a3a83',
          900: '#08305f'
        }
      }
    }
  },
  plugins: [],
};
