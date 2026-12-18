/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        lb: {
          bg: '#14181C',
          surface: '#1F252B',
          card: '#2C3440',
          green: '#00E054',
          orange: '#FF8000',
          blue: '#40BCF4',
          text: '#9AB',
        },
      },
    },
  },
  plugins: [],
};
