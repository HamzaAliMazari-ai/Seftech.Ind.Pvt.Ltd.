/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0A1C30',
          900: '#0F2942',
          800: '#1B365D',
          700: '#294C6D',
          600: '#3B6287',
          100: '#E8EFF6',
          50: '#F3F7FB',
        },
        teal: {
          700: '#086961',
          600: '#0A857B',
          500: '#0CA397',
          400: '#2BB9AD',
          100: '#D1F2EE',
          50: '#EFFBF9',
        },
      },
      fontFamily: {
        heading: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(15, 41, 66, 0.06), 0 1px 2px -1px rgba(15, 41, 66, 0.04)',
        card: '0 8px 24px -6px rgba(15, 41, 66, 0.08)',
      },
    },
  },
  plugins: [],
};
