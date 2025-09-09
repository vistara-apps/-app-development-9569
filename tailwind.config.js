/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 15%, 95%)',
        accent: 'hsl(30, 80%, 50%)',
        primary: 'hsl(210, 80%, 30%)',
        surface: 'hsl(210, 15%, 100%)',
        textPrimary: 'hsl(210, 15%, 15%)',
        textSecondary: 'hsl(210, 15%, 40%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 15%, 0%, 0.08)',
        'modal': '0 16px 32px hsla(210, 15%, 0%, 0.16)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'xxl': '24px',
      }
    },
  },
  plugins: [],
}