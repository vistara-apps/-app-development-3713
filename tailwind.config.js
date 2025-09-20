/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 40%, 8%)',
        accent: 'hsl(150, 100%, 40%)',
        primary: 'hsl(210, 100%, 50%)',
        surface: 'hsl(210, 30%, 12%)',
        textPrimary: 'hsl(210, 10%, 95%)',
        textSecondary: 'hsl(210, 10%, 70%)',
        border: 'hsl(210, 20%, 20%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 5px 15px hsla(0,0%,0%,0.2)',
        'modal': '0 10px 30px hsla(0,0%,0%,0.4)',
      },
      animation: {
        'fadeIn': 'fadeIn 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slideIn': 'slideIn 400ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}