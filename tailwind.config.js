/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f3ff',
          100: '#ede9fe',
          500: '#4F46E5',
          600: '#4338ca',
          700: '#3730a3',
        },
        secondary: {
          100: '#dcfce7',
          500: '#22C55E',
          600: '#16a34a',
        },
        dark: {
          900: '#0f172a',
          800: '#1e293b',
        },
      },
    },
  },
  plugins: [],
  safelist: [
    'from-slate-50',
    'via-white',
    'to-blue-50',
    'from-primary-500',
    'to-secondary-500',
    'from-blue-400',
    'to-blue-600',
    'from-pink-400',
    'to-pink-600',
    'from-teal-400',
    'to-teal-600',
    'from-purple-400',
    'to-purple-600',
    'from-orange-400',
    'to-orange-600',
  ],
}
