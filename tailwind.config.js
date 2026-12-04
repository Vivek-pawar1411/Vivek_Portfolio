/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B365D',
          dark: '#0F2744',
          light: '#2B547E',
        },
        accent: {
          DEFAULT: '#2563EB',
          light: '#3B82F6',
          hover: '#1D4ED8',
        },
        slate: {
          850: '#151f32',
          900: '#0f172a',
          950: '#070c18',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
