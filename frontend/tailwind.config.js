/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F0F0F',
        surface: '#1A1A1A',
        'surface-elevated': '#242424',
        border: '#2E2E2E',
        primary: '#6C63FF',
        'primary-hover': '#574FD6',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        'text-primary': '#F1F1F1',
        'text-secondary': '#9CA3AF',
        'text-muted': '#6B7280',
        'star-filled': '#FBBF24',
        'star-empty': '#374151',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
      }
    },
  },
  plugins: [],
}
