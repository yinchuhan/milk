/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'milk-dark': '#141413',
        'milk-light': '#faf9f5',
        'milk-gray': '#b0aea5',
        'milk-border': '#e8e6dc',
        'milk-orange': '#d97757',
        'milk-blue': '#6a9bcc',
        'milk-green': '#788c5d',
      },
      fontFamily: {
        'heading': ['Poppins', 'Arial', 'sans-serif'],
        'body': ['Lora', 'Georgia', 'serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(20, 20, 19, 0.08)',
        'medium': '0 4px 12px rgba(20, 20, 19, 0.12)',
        'hard': '0 8px 24px rgba(20, 20, 19, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
