/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./App.tsx",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          500: '#3B82F6',
          600: '#2563EB',
        },
        accent: {
          400: '#60A5FA',
          500: '#3B82F6',
        },
        support: {
          400: '#9CA3AF',
          500: '#6B7280',
        },
        surface: {
          50: '#F9FAFB',
          100: '#F3F4F6',
        },
        border: {
          200: '#E5E7EB',
          300: '#D1D5DB',
        },
        content: {
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
      },
    },
  },
  plugins: [],
}