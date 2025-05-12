/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blue: {
          50: '#edf3fa',
          100: '#d1e0f2',
          200: '#a3c1e5',
          300: '#75a1d8',
          400: '#4882cb',
          500: '#4771b7', // Primary blue
          600: '#3a5c93',
          700: '#2d476f',
          800: '#1f334c',
          900: '#101a26',
        },
        pink: {
          50: '#fbeef3',
          100: '#f6dde8',
          200: '#edbbd1',
          300: '#e499ba',
          400: '#db77a3',
          500: '#d46294', // Primary pink
          600: '#aa4e77',
          700: '#803b59',
          800: '#55273c',
          900: '#2b141e',
        },
        green: {
          50: '#eef9f4',
          100: '#d6f0e4',
          200: '#ade1c9',
          300: '#85d2af',
          400: '#66ca95', // Primary green
          500: '#4cab7c',
          600: '#3d8963',
          700: '#2e674a',
          800: '#1f4532',
          900: '#0f2219',
        },
        orange: {
          50: '#fff6e5',
          100: '#ffeacc',
          200: '#ffd599',
          300: '#ffc066',
          400: '#ffab33',
          500: '#ff9500', // Primary orange/gold
          600: '#cc7700',
          700: '#995900',
          800: '#663c00',
          900: '#331e00',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 5px 0 rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
};