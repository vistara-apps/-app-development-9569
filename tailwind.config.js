/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 80%, 30%)',
        accent: 'hsl(30, 80%, 50%)',
        bg: 'hsl(210, 15%, 95%)',
        surface: 'hsl(210, 15%, 100%)',
        textPrimary: 'hsl(210, 15%, 15%)',
        textSecondary: 'hsl(210, 15%, 40%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'xxl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 15%, 0%, 0.08)',
        'modal': '0 16px 32px hsla(210, 15%, 0%, 0.16)',
      },
      animation: {
        'fadeIn': 'fadeIn 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'slideUp': 'slideUp 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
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
      },
    },
  },
  plugins: [],
}