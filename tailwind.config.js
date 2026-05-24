/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          light: '#ffa961',
          DEFAULT: '#ff8c42',
          dark: '#e67e2a',
          950: '#7c2d12',
        },
        secondary: {
          50: '#fff7ed',
          100: '#ffedd5',
          light: '#ff8a5e',
          DEFAULT: '#ff6b42',
          dark: '#e65e3a',
          950: '#7c2d12',
        },
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          light: '#f87171',
          DEFAULT: '#ef4444',
          dark: '#dc2626',
          950: '#450a0a',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          light: '#4ade80',
          DEFAULT: '#22c55e',
          dark: '#16a34a',
          950: '#052e16',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          light: '#fbbf24',
          DEFAULT: '#f59e0b',
          dark: '#d97706',
          950: '#451a03',
        },
      },
      screens: {
        'xs': '320px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
}
