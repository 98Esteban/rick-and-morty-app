/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#8B5CF6',
        'primary-dark': '#7C3AED',
        'primary-light': '#A78BFA',
        'favorite': '#EAB308',
        'favorite-active': '#FBBF24',
        'surface': '#FFFFFF',
        'background': '#F5F5F5',
        'text-primary': '#1F2937',
        'text-secondary': '#6B7280',
        'border': '#E5E7EB'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem'
      }
    },
  },
  plugins: [],
}
