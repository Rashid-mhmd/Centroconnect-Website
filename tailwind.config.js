/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#01569D',
          royal: '#3F6DCD',
          sky: '#4EB9F4',
          light: '#93CFF4',
          soft: '#F5F9FC',
          ink: '#172B3A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(1, 86, 157, 0.07), 0 1px 3px rgba(23, 43, 58, 0.04)',
        'card-hover': '0 16px 36px -8px rgba(1, 86, 157, 0.14), 0 4px 12px rgba(63, 109, 205, 0.08)',
        nav: '0 2px 16px -2px rgba(23, 43, 58, 0.06)',
      },
    },
  },
  plugins: [],
};
