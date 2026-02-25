/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,css}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E5FFF',
        accent: '#00BFA6',
      },
      borderRadius: {
        lg: '12px'
      }
    }
  },
  plugins: []
};